using System;

namespace CustomerLab;

public sealed class Customer
{
    public int Id { get; }
    public string Name { get; }
    public string City { get; }
    public string Phone { get; }

    public Customer(int id, string name, string city, string phone)
    {
        if (id <= 0) throw new ArgumentException("编号必须是正整数。");
        Id = id;
        Name = Required(name, "姓名");
        City = Required(city, "城市");
        Phone = Required(phone, "电话");
    }

    private static string Required(string text, string field)
    {
        if (string.IsNullOrWhiteSpace(text))
            throw new ArgumentException(field + "不能为空。");
        return text.Trim();
    }
}
