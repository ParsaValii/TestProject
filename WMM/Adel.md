# Adel features used in this application

This guide covers the Adel conventions currently used for authorization, sidebar entries, and localization. The examples are from [PermissionName.cs](./WMM.Model/Common/PermissionName.cs) and the resource files under [WMM.Model/Resources](./WMM.Model/Resources).

## Authorization and sidebar items

The application defines its permissions as members of the `PermissionName` enum. A permission attribute describes who can use a permission and, when it is a navigation item, its position and presentation in the sidebar.

### Define a permission

Add a uniquely named enum member and declare the roles that can access it:

```csharp
public enum PermissionName
{
    [Permission(RoleName.Administrator, Order = 222, Icon = "fad fa-cube")]
    ProductDashboard,

    [Permission(
        RoleName.Administrator,
        Parent = ProductDashboard,
        Order = 222,
        Icon = "fad fa-plus")]
    CreateProduct,
}
```

In the Product example, `ProductDashboard` is a top-level sidebar item and `CreateProduct` is its child. `Parent` establishes the hierarchy; `Order` and `Icon` control sidebar placement and appearance. Adel considers a permission to be shown on the sidebar when its `Order` is greater than zero. Permissions without sidebar metadata can still protect operations without adding navigation entries.

Choose the roles according to the intended access policy. For example, the enum also uses `RoleName.Anonymous`, `RoleName.Authenticated`, and `RoleName.Administrator`. `[NoDisplay]` is used for enum values such as `NotSet` that should not be shown or selected as ordinary permissions.

### Apply permissions to operations

Use the permission attribute on controller actions and other protected operations:

```csharp
[Permission(PermissionName.ProductDashboard, IsPage = true)]
public IActionResult Index() => View();

[Permission(PermissionName.ProductDashboard)]
public override async Task<JsonResult> GetRichTable()
{
    // Load and return dashboard data.
}
```

`IsPage = true` identifies the page action associated with the permission. Apply authorization to data and AJAX actions as well as pages; hiding a sidebar item is not a substitute for protecting its endpoints.

For conditional behavior inside an operation, check the current user's access explicitly. Products uses `OfficeContext.HasAccess(PermissionName.SeeAllProducts)` to decide whether to include inactive products. Define a separate permission when access to a capability differs from access to its page.

### Localize the permission title

Add a `.resx` entry whose key exactly matches the enum member name. For the Product entries, [PermissionName.resx](./WMM.Model/Resources/Common/PermissionName.resx) contains:

```xml
<data name="ProductDashboard" xml:space="preserve">
    <value>مدیریت کالا</value>
</data>
<data name="CreateProduct" xml:space="preserve">
    <value>ثبت کالا</value>
</data>
```

Adel uses the localized permission title when presenting the item in the sidebar and other permission UI. Keep the enum name and resource key aligned; the key is not the translated text.

## Localization

Adel uses `.resx` resources and the current UI culture to provide localized display names for types, properties, enum values, and shared UI strings. Localization is initialized by Adel with the `Resources` directory as the resource path. In this repository, type-specific resources follow the convention:

```text
<project>/Resources/<namespace folder>/<TypeName>.resx
```

For example, the `WMM.ProductNS.Product` type has [Product.resx](./WMM.Model/Resources/ProductNS/Product.resx). The exact folder and file names are important: the resource file corresponds to the type, and its keys correspond to the members whose display names are needed.

### Entity fields

Use `.` as the key for the type's display name, and use each property name as the key for its field label:

```xml
<data name="." xml:space="preserve">
    <value>کالا</value>
</data>
<data name="Name" xml:space="preserve">
    <value>اسم</value>
</data>
<data name="Code" xml:space="preserve">
    <value>کد</value>
</data>
```

The same rule applies to other entities. For example, [Place.resx](./WMM.Model/Resources/PlaceNS/Place.resx) localizes the type and properties such as `Name`, `Code`, `Parent`, and `Type`.

### Enum items

Create a resource file named after the enum type. Use `.` for the enum's display name and each enum member's identifier for its displayed value. For example, [MeasurementUnit.resx](./WMM.Model/Resources/ProductNS/MeasurementUnit.resx) contains keys for `Count`, `Kg`, `Meter`, and `Liter`; [ProductLifeCycle.resx](./WMM.Model/Resources/ProductNS/ProductLifeCycle.resx) contains keys for `Active` and `Deactive`.

In code, Adel's enum display-name extension retrieves the localized label:

```csharp
product.MeasurementUnit.GetDisplayName()
```

### Sidebar items

Sidebar labels use the same member-name key convention, but are stored in the resource file for the permission enum, `Resources/Common/PermissionName.resx`. Add one entry for every permission that needs a localized title. The permission's `Parent`, `Order`, and `Icon` metadata controls its sidebar structure and appearance; its resource entry controls its displayed name.

### Reuse labels and metadata with `[From]`

A view-model or calculated property can reuse the display name and property metadata of an existing property instead of defining them again. Use `[From]` with `nameof(...)`; specify the source type when the property belongs to another type:

```csharp
public class CreateProductViewModel
{
    [From(nameof(Product.Name), typeof(Product))]
    public required string Name { get; set; }
}
```

This connects the view-model field to `Product.Name`, so its localized display name comes from the Product resource. Adel also copies source property attributes such as validation metadata. If the source property is on the same type, the `typeof` argument can be omitted:

```csharp
[From(nameof(Roles))]
public IList<RoleName> RoleNames => /* derived value */;
```

This same-type form is used by `ApplicationUser.RoleNames`. Use `nameof` rather than a string literal to keep the reference tied to the source member. Add local `.resx` entries for fields that do not reuse an existing property, and add `[Ignore(typeof(SomeAttribute))]` if an inherited source attribute should not apply to the receiving property.

### Shared strings and culture-specific resources

For shared UI text rather than a model member label, use the shared localizer. Razor view imports in the application inject `SharedLocalizer` as `SR`, so a shared key can be rendered as `@SR["SomeKey"]`. Shared resources use the `SharedResources` name; [SharedResources.fa-IR.resx](./WMM/Resources/SharedResources.fa-IR.resx) is an example of a culture-specific shared resource file. Add the corresponding culture-specific resource for each supported translation and keep resource keys consistent across cultures.
