using System.IO;
using System.Text.Json;
using System.Threading.Tasks;

namespace CustomerLab;

public interface ICustomerStore
{
    Task<CustomerBook> LoadAsync();
    Task SaveAsync(CustomerBook book);
}

public sealed class JsonCustomerStore : ICustomerStore
{
    private readonly string _path;
    private static readonly JsonSerializerOptions Options = new() { WriteIndented = true };

    public JsonCustomerStore(string path)
    {
        _path = path;
    }

    public async Task<CustomerBook> LoadAsync()
    {
        if (!File.Exists(_path)) return CustomerBook.Sample();
        await using var input = File.OpenRead(_path);
        return await JsonSerializer.DeserializeAsync<CustomerBook>(input)
            ?? throw new JsonException("名单内容为空。");
    }

    public async Task SaveAsync(CustomerBook book)
    {
        // 先写完临时文件，再替换旧名单。
        string temp = _path + ".tmp";
        await using (var output = File.Create(temp))
        {
            await JsonSerializer.SerializeAsync(output, book, Options);
        }
        File.Move(temp, _path, overwrite: true);
    }
}
