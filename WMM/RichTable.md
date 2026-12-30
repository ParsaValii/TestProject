# RichTable

A RichTable is the application's reusable, server-backed table component. The page provides a named table placeholder, the controller supplies its data through `IRichTable<TEntity>`, and a table partial declares which entity properties to display. The entity implements `IRichTableRow` so each row has the identity and read-state information expected by the component.

The Products implementation is the example throughout this guide:

- Entity: [Product.cs](./WMM.Model/Product/Product.cs)
- Controller: [ProductsController.cs](./WMM.Other/Product/Controller/ProductsController.cs)
- Dashboard view model: [ProductDashboardViewModel.cs](./WMM.Other/Product/ViewModel/ProductDashboardViewModel.cs)
- Page placeholder: [Index.cshtml](./WMM.Other/Views/Products/Index.cshtml)
- Table columns: [ProductsTable.cshtml](./WMM.Other/Views/Products/Partial/ProductsTable.cshtml)

## How to Use

Replace `Product` and `Products` below with the entity and feature names in your application.

### 1. Make the entity a RichTable row

Implement `IRichTableRow` on the entity. The interface supplies the row's string ID and whether it has been read by the current user.

```csharp
public class Product : IRichTableRow
{
    public int Id { get; set; }

    public bool IsReadByCurrentUser => true;
    string IRichTableRow.Id => Id.ToString();
}
```

In the real [Product.cs](./WMM.Model/Product/Product.cs), the interface implementation is grouped under `#region IRichTableRow`. It converts the database `int` key to the interface's string ID. The sample reports every product as read; use the entity's actual per-user read state instead if your feature tracks it.

### 2. Add the table to the dashboard view model

Expose the table using the entity type:

```csharp
public class ProductDashboardViewModel
{
    public IRichTable<Product>? RichTable { get; set; }
    public Product? Selected { get; set; }
}
```

The `RichTable` property name is used by the Razor `rich-table` attribute and by the controller when it creates the response model. Keep those names consistent.

### 3. Create the page placeholder

In the entity's dashboard page, add a table element with a unique name and bind it to the view-model property:

```cshtml
@model ProductDashboardViewModel

<table rich-table-name="Products" rich-table="RichTable"></table>
```

This is the pattern in [Index.cshtml](./WMM.Other/Views/Products/Index.cshtml). Choose a `rich-table-name` that identifies your table, and set `rich-table` to the property that receives its data.

### 4. Declare the displayed columns

Create the table partial for the dashboard and list the entity properties to display:

```cshtml
@model ProductDashboardViewModel

<table rich-table="RichTable" has-detail="true" columns="
    @nameof(Product.Name),
    @nameof(Product.Code),
    @nameof(Product.MeasurementUnit),
    @nameof(Product.LifeCycle),
    @nameof(Product.CreationTime),
    ">
</table>
```

The Products partial uses `@nameof(...)` so column names are tied to the C# model rather than handwritten strings. Add or remove properties to match the table you want. Nested properties can be expressed with a dotted path, as Products does for `Product.CreationEvent.Creator`.

Use `has-detail="true"` when the table should offer a row detail view; if you enable it, implement the details action in step 6 as well.

### 5. Populate and return the table from the controller

The dashboard controller should:

1. Provide the page action (`Index`) and override `GetRichTable`.
2. Build an entity query from the application's data context.
3. Apply the feature's access rules and any requested filters.
4. Call `PopulateRichTableAsync`, supplying a stable tie-breaker ordering where appropriate.
5. Load related data needed by displayed columns if it is not already available.
6. Return `GenerateRichTableResultAsync` with the table and dashboard view model.

Products illustrates the pattern:

```csharp
[Permission(PermissionName.ProductDashboard, IsPage = true)]
public IActionResult Index() => View();

[Permission(PermissionName.ProductDashboard)]
public override async Task<JsonResult> GetRichTable()
{
    var query = OfficeContext.DbContext.Set<Product>()
        .Include(p => p.CreationEvent)
        .WhereIf(
            !OfficeContext.HasAccess(PermissionName.SeeAllProducts).HasAccess,
            Product.IsActiveExpression);

    if (IntId.HasValue)
    {
        query = query.Where(p => p.Id == IntId);
    }

    var richTable = await PopulateRichTableAsync(
        query,
        rows => rows.ThenBy(p => p.Id));

    var creatorIds = richTable.Select(p => p.CreationEvent?.CreatorId).Distinct();
    await OfficeContext.DbContext.Set<NaturalPerson>()
        .Where(p => creatorIds.Contains(p.Id))
        .LoadAsync();

    return await GenerateRichTableResultAsync(richTable,
        new ProductDashboardViewModel { RichTable = richTable });
}
```

Adapt the query and permission names for the entity. Do not copy the Products access filter unless it matches your feature's policy. Include related entities needed for the columns; Products also loads creator records after populating its table because its displayed creator is nested under `CreationEvent`.

### 6. Implement details when the table has them

If the column partial sets `has-detail="true"`, provide the controller's details action and return a view model containing the selected entity. Products loads the selected product and returns it through `GenerateRichTableDetailsResultAsync`:

```csharp
[Permission(PermissionName.ProductDashboard)]
public override async Task<JsonResult> GetDetails()
{
    var loader = OfficeContext.GetRequiredService<IProductLoader>();
    var target = await loader.GetProduct(
        IntId ?? throw new Exception($"No {nameof(IntId)}"));

    var model = new ProductDashboardViewModel { Selected = target };
    return await GenerateRichTableDetailsResultAsync(model);
}
```

Adapt the loader and selected-item property for your entity. If you do not need row details, omit `has-detail="true"` and this details implementation.

## Final checklist

- The entity implements `IRichTableRow` and returns a stable string row ID.
- The dashboard view model contains `IRichTable<TEntity> RichTable`.
- The page placeholder's `rich-table-name` is unique and its `rich-table` value matches the view-model property.
- The table partial lists valid entity properties and has the intended details setting.
- `GetRichTable` queries the right entity, enforces access rules, populates the RichTable, and returns it with the matching view model.
- Related data used by displayed columns is loaded.
- When details are enabled, `GetDetails` loads and returns the selected entity.
