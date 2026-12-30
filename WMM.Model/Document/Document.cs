namespace WMM.Common;

public class Document : OfficeDocument
{
    public Document() { }
    public Document(Document document)
        : base(document) => Name = document.Name;

    public void AddToDb(OfficeDbContext context)
    {
        context.Add(this);
        foreach (var image in Images)
        {
            context.Add(image);
        }
    }

    public string Name { get; set; } = default!;

    public string NameWithOwner => $"{Name} ({Owner?.DisplayName})";

    public ApplicationUser? ApplicationUserOwner => Owner as ApplicationUser;

    [ComputeValueFrom(nameof(Name))]
    public override string DisplayName { get; set; } = default!;

    [CreationTime]
    public DateTime CreationTime { get; set; }
}

public class ByteFile : OfficeByteFile
{
    public ByteFile()
    {
    }

    public ByteFile(OfficeByteFile file)
        : base(file)
    { }

    public ByteFile(ByteFile file)
        : base(file) { }

    public new Document Document { get; set; } = default!;
}
