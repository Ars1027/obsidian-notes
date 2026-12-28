using System;
using System.Collections.Generic;
using System.Linq;

namespace CustomerLab;

public static class Lessons
{
    public static int Run(string day)
    {
        switch (day)
        {
            case "22": Variables(); break;
            case "23": CheckIds(); break;
            case "24": PrintCards(); break;
            case "25": Query(); break;
            default:
                Console.WriteLine("选择日期 22、23、24、25 或 26。");
                return 1;
        }
        return 0;
    }

    private static void Variables()
    {
        int id = 101;
        string name = "林夏";
        string phone = "010-0001";
        decimal price = 19.90m;
        int quantity = 3;
        decimal total = price * quantity;
        bool freeShipping = total >= 60m;

        Console.WriteLine($"客户 {id}　{name}　{phone}");
        Console.WriteLine($"商品金额　{price:F2} × {quantity} = {total:F2} 元");
        Console.WriteLine($"满 60 元免运费　{(freeShipping ? "是" : "否")}");
    }

    private static void CheckIds()
    {
        string[] inputs = ["101", "0", "abc", "104"];
        int accepted = 0;
        foreach (string text in inputs)
        {
            if (!Program.TryReadId(text, out int id))
            {
                Console.WriteLine($"{text} → 编号格式错误");
                continue;
            }
            accepted++;
            Console.WriteLine($"{text} → 正整数 {id}");
        }
        Console.WriteLine($"格式通过　{accepted} / {inputs.Length}");
    }

    private static void PrintCards()
    {
        Customer customer = CustomerBook.Sample().Find(101);
        CustomerCard[] cards = [new CustomerCard(), new PublicCard()];
        foreach (CustomerCard card in cards)
            Console.WriteLine(card.Format(customer));
    }

    private static void Query()
    {
        CustomerBook book = CustomerBook.Sample();
        Console.WriteLine("姓名或城市含“林”");
        Program.Show(book.Search("林"));

        Dictionary<string, int> counts = new();
        foreach (Customer c in book.Customers)
            counts[c.City] = counts.GetValueOrDefault(c.City) + 1;

        Console.WriteLine("\n按城市统计全部客户");
        foreach (var pair in counts.OrderByDescending(p => p.Value))
            Console.WriteLine($"{pair.Key}　{pair.Value} 人");
    }
}

// 同一位客户的两种展示方式。
public class CustomerCard
{
    public virtual string Format(Customer c) => $"{c.Id}　{c.Name}　{c.City}　{c.Phone}";
}

public sealed class PublicCard : CustomerCard
{
    public override string Format(Customer c) => $"{c.Id}　{c.Name}　{c.City}";
}
