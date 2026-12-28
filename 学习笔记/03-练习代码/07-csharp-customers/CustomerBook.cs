using System;
using System.Collections.Generic;
using System.Linq;

namespace CustomerLab;

public sealed class CustomerBook
{
    private readonly List<Customer> _customers;
    public IReadOnlyList<Customer> Customers => _customers;
    public int NextId { get; private set; }

    public CustomerBook(IReadOnlyList<Customer> customers, int nextId)
    {
        if (customers == null || nextId < 1 ||
            customers.Any(c => c == null || c.Id >= nextId) ||
            customers.Select(c => c.Id).Distinct().Count() != customers.Count)
            throw new ArgumentException("客户编号或下一个编号有误。");

        _customers = new List<Customer>(customers);
        NextId = nextId;
    }

    public static CustomerBook Sample()
    {
        Customer[] initial = [
            new Customer(101, "林夏", "杭州", "010-0001"),
            new Customer(102, "周明", "南京", "025-0002"),
            new Customer(103, "林远", "杭州", "0571-0003")
        ];
        return new CustomerBook(initial, 104);
    }

    public Customer Add(string name, string city, string phone)
    {
        var customer = new Customer(NextId, name, city, phone);
        _customers.Add(customer);
        NextId++;
        return customer;
    }

    public Customer Find(int id)
    {
        return _customers.FirstOrDefault(c => c.Id == id)
            ?? throw new KeyNotFoundException($"没有编号为 {id} 的客户。");
    }

    public Customer Update(int id, string name, string city, string phone)
    {
        Customer old = Find(id);
        var updated = new Customer(id, name, city, phone);
        _customers[_customers.IndexOf(old)] = updated;
        return updated;
    }

    public void Remove(int id)
    {
        _customers.Remove(Find(id));
    }

    public List<Customer> Search(string keyword)
    {
        string term = keyword.Trim();
        return _customers
            .Where(c => c.Name.Contains(term, StringComparison.OrdinalIgnoreCase)
                     || c.City.Contains(term, StringComparison.OrdinalIgnoreCase)
                     || c.Id.ToString() == term)
            .OrderBy(c => c.Id)
            .ToList();
    }
}
