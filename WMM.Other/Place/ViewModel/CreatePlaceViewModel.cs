using System.Diagnostics.CodeAnalysis;

namespace WMM.PlaceNS;

public class CreatePlaceViewModel
{
    [SetsRequiredMembers]
    public CreatePlaceViewModel()
    {
        Name = string.Empty;
        Code = string.Empty;
    }

    [SetsRequiredMembers]
    public CreatePlaceViewModel(Place place)
    {
        Id = place.Id;
        Name = place.Name;
        Code = place.Code;
        Type = place.Type;
        ParentId = place.ParentId;
    }

    [Hidden]
    public int? Id { get; set; }

    [From(nameof(Place.Name), typeof(Place))]
    public required string Name { get; set; }

    [From(nameof(Place.Code), typeof(Place))]
    public required string Code { get; set; }

    [From(nameof(Place.Type), typeof(Place))]
    public PlaceType Type { get; set; }

    [From(nameof(Place.Parent), typeof(Place))]
    [Select(AjaxMethod = nameof(GetParentIds))]
    public int? ParentId { get; set; }

    [Permission(PermissionName.CreatePlace)]
    public static async Task<Select2AjaxResult> GetParentIds(string term, bool isId, IOfficeContext officeContext)
    {
        var query = officeContext.DbContext
            .Set<Place>()
            .Where(Place.IsActiveExpression);

        if (isId)
        {
            query = query.Where(i => i.Id == int.Parse(term));
        }
        else if (!string.IsNullOrWhiteSpace(term))
        {
            query = query.Where(i => i.Code!.Contains(term) || i.Name.Contains(term));
        }

        var result = await query
            .Take(50)
            .ToListAsync();

        return new(result.Select(i => new Select2Item { Id = i.Id.ToString(), Text = $"{i.Name} ({i.Code})" }));
    }

    internal async Task UpdateModel(Place model, PlaceEvent newEvent, IOfficeContext officeContext)
    {
        model.Name = Name;
        model.Type = Type;
        model.Code = Code;

        model.ParentId = ParentId;
        if (model.ParentId is not null)
        {
            model.Parent = await officeContext.DbContext.Set<Place>()
                .Where(p => p.Id == model.ParentId)
                .SingleAsync();
        }
    }
}
