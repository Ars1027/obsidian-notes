using System;
using System.Collections.Generic;
using System.IO;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;

namespace CustomerLab;

public static class Program
{
    public static async Task<int> Main(string[] args)
    {
        Console.InputEncoding = new UTF8Encoding(false);
        Console.OutputEncoding = new UTF8Encoding(false);
        if (args.Length > 0 && args[0] != "26")
            return Lessons.Run(args[0]);

        ICustomerStore store = new JsonCustomerStore("customers.json");
        try
        {
            CustomerBook book = await store.LoadAsync();
            Console.WriteLine("客户管理");
            Show(book.Customers);
            await MenuAsync(book, store);
            return 0;
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException
                                   or JsonException or ArgumentException)
        {
            Console.Error.WriteLine("客户文件读写失败，请检查 customers.json。");
            Console.Error.WriteLine(ex.Message);
            return 1;
        }
    }

    private static async Task MenuAsync(CustomerBook book, ICustomerStore store)
    {
        while (true)
        {
            Console.WriteLine("\n1 查询　2 新增　3 修改　4 删除　0 退出");
            string? option = Read("选择");
            if (option is null or "0") return;

            try
            {
                switch (option)
                {
                    case "1":
                        string? keyword = Read("姓名、城市或编号（回车查全部）");
                        if (keyword == null) return;
                        Show(book.Search(keyword));
                        continue;
                    case "2":
                        Customer added = book.Add(Field("姓名"), Field("城市"), Field("电话"));
                        await store.SaveAsync(book);
                        Console.WriteLine($"已新增 {added.Id}　{added.Name}");
                        break;
                    case "3":
                        Customer old = book.Find(ReadId());
                        Console.WriteLine("直接回车可保留原值");
                        Customer updated = book.Update(old.Id, Field("姓名", old.Name),
                            Field("城市", old.City), Field("电话", old.Phone));
                        await store.SaveAsync(book);
                        Console.WriteLine($"已修改 {updated.Id}　{updated.Name}");
                        break;
                    case "4":
                        Customer target = book.Find(ReadId());
                        string? answer = Read($"删除 {target.Id} {target.Name}（{target.City}）？输入 y 确认");
                        if (!string.Equals(answer, "y", StringComparison.OrdinalIgnoreCase))
                        {
                            Console.WriteLine("已取消删除");
                            continue;
                        }
                        book.Remove(target.Id);
                        await store.SaveAsync(book);
                        Console.WriteLine($"已删除 {target.Id}　{target.Name}");
                        break;
                    default:
                        Console.WriteLine("请输入 0 到 4。");
                        break;
                }
            }
            catch (Exception ex) when (ex is ArgumentException or KeyNotFoundException)
            {
                Console.WriteLine(ex.Message);
            }
            catch (EndOfStreamException)
            {
                return;
            }
        }
    }

    private static string? Read(string prompt)
    {
        Console.Write(prompt + " > ");
        return Console.ReadLine()?.Trim();
    }

    private static string Field(string label, string? previous = null)
    {
        string prompt = previous == null ? label : $"{label} [{previous}]";
        string input = Read(prompt) ?? throw new EndOfStreamException();
        if (input.Length > 0) return input;
        return previous ?? throw new ArgumentException(label + "不能为空。");
    }

    private static int ReadId()
    {
        string text = Read("客户编号") ?? throw new EndOfStreamException();
        if (!TryReadId(text, out int id))
            throw new ArgumentException("请输入正整数编号。");
        return id;
    }

    public static bool TryReadId(string text, out int id)
    {
        return int.TryParse(text, out id) && id > 0;
    }

    public static void Show(IReadOnlyList<Customer> rows)
    {
        foreach (Customer c in rows)
            Console.WriteLine($"{c.Id}　{c.Name}　{c.City}　{c.Phone}");
        Console.WriteLine($"共 {rows.Count} 位客户");
    }
}
