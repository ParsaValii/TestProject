# OfficeAction
OfficeAction is the application's way to describe and run operations on an entity target. An action can be event-only (for example, recording creation), edit a target, or transition its lifecycle. Action metadata also determines how an action is presented, such as a button in a details Options card or a link to an edit page. Actions can be recorded as typed events on the target.

Products demonstrates the pieces that work together:

- Action enum and metadata: [ProductAction.cs](./WMM.Model/Product/OfficeAction/ProductAction.cs)
- Target entity: [Product.cs](./WMM.Model/Product/Product.cs)
- Event model: [ProductEvent.cs](./WMM.Model/Product/OfficeAction/ProductEvent.cs)
- Manner container: [ProductMannerContainer.cs](./WMM.Other/Product/MannerContainer/ProductMannerContainer.cs)
- Options card partial: [Details.Options.cshtml](./WMM.Other/Views/Products/Partial/Details.Options.cshtml)
- Details card registration: [ProductDetailsCard.cs](./WMM.Other/Product/ViewModel/ProductDetailsCard.cs)
- Action execution example: [ProductBuilder.cs](./WMM.Other/Product/Builder/ProductBuilder.cs)

## How to use

Replace `Product` and `Products` with the target entity and feature names in your application.

### 1. Prepare the entity as an OfficeAction target

The entity declares its action enum and event type with `OfficeActionTarget`, and implements `IOfficeActionTarget`. The target provides its lifecycle, event collection, and stable string ID to the OfficeAction system.

The Product class uses this pattern:

```csharp
[OfficeActionTarget(typeof(ProductAction), typeof(ProductEvent))]
public class Product : IOfficeActionTarget
{
    public int Id { get; set; }
    public ProductLifeCycle LifeCycle { get; set; }
    public List<ProductEvent> Events { get; set; } = [];

    [NotMapped]
    public IEnumerable<IOfficeActionEvent> OfficeActionEvents => Events;

    [NotMapped]
    public List<IOfficeActionEvent> AllEvents { get; set; } = [];

    public string StringId => Id.ToString();

    [NotMapped]
    public IConvertible OfficeActionLifeCycle
    {
        get => LifeCycle;
        set => LifeCycle = (ProductLifeCycle)value;
    }
}
```

Use your entity's actual key and lifecycle type. If the entity does not yet have lifecycle states, define a lifecycle enum that includes `NotSet` and the states your actions need to transition between. Product's complete target implementation is in the `IOfficeActionTarget` region of [Product.cs](./WMM.Model/Product/Product.cs).

### 2. Define the action event

Create an entity-specific event type implementing `IOfficeActionEvent`. It records the action and target along with the standard event information, such as creator, time, lifecycle transition, description, and change log.

In [ProductEvent.cs](./WMM.Model/Product/OfficeAction/ProductEvent.cs), the event stores the integer action value in `OfficeAction`, exposes the enum through `OfficeActionEnum`, and references the `Product` target. Its constructor calls `InitializeIOfficeActionEvent(args)` to initialize the common event data. Follow this event pattern for your entity, keeping the target and enum types consistent with the target attribute and action enum.

### 3. Declare actions and their metadata

Create an enum with `NotSet` as its default value. Each enum member represents an action; attributes declare its behavior and presentation.

```csharp
public enum ProductAction
{
    NotSet,

    [ForEventOnly]
    [Create]
    CreateProductByCreatePage,

    [OfficeActionMannerContainer(typeof(IProductMannerContainer))]
    [Edit]
    [OptionsCard]
    [ProductAction(AsLink = true, ButtonOrder = 50)]
    EditProduct,

    [OfficeActionMannerContainer(typeof(IProductMannerContainer))]
    [ProductAction(
        From = ProductLifeCycle.Active,
        To = ProductLifeCycle.Deactive,
        Sense = Sense.Danger,
        Icon = "fa fa-eye-slash")]
    [WithRequiredDescription]
    [OptionsCard]
    DeactivateProduct,
}
```

Products also defines `ActivateProduct` as the reverse lifecycle transition. Use the attributes appropriate to each action:

- `[ForEventOnly]` marks an action used to record an event rather than expose it as an interactive action.
- `[Create]` and `[Edit]` identify the operation type.
- `[From]`/`[To]` values on the entity-specific action attribute define lifecycle transitions.
- `[OptionsCard]` makes the action available to the Options-card button helper.
- `[WithRequiredDescription]` requires a description for that action.
- `Sense`, `Icon`, `AsLink`, and `ButtonOrder` customize presentation.
- `[OfficeActionMannerContainer(...)]` associates an action with the container that resolves its target and any action-specific values.

At the end of the enum, define the container interface and the entity-specific action attribute. Product's declarations are:

```csharp
public interface IProductMannerContainer : IOfficeActionMannerContainer;

public class ProductActionAttribute
    : OfficeActionAttribute<Product, ProductAction, ProductLifeCycle>;
```

Use your own entity, action enum, and lifecycle enum in the generic arguments.

### 4. Implement the manner container

Create an injectable container implementing the interface from the action enum. Its `GetTarget` method loads the target identified by the action request:

```csharp
[Injectable(typeof(IProductMannerContainer))]
public class ProductMannerContainer(
    IOfficeContextAccessor officeContextAccessor) : IProductMannerContainer
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<IOfficeActionTarget> GetTarget(OfficeActionViewModel model)
    {
        var loader = OfficeContext.GetRequiredService<IProductLoader>();
        return await loader.GetProduct(model.Id);
    }
}
```

Adapt the loader and lookup to your entity. For actions that need custom link destinations or route values, add an `[OfficeActionLinkValues(...)]` method. Product's edit action maps to the product create/edit page and passes the target ID:

```csharp
[OfficeActionLinkValues(ProductAction.EditProduct)]
public OfficeActionLinkValueResult Get_EditProduct_LinkValues(
    Product target,
    IOfficeActionContext _) => new()
{
    ControllerName = Utils.GetControllerName(nameof(ProductsController)),
    ActionName = nameof(ProductsController.CreateProduct),
    Values = new { target.Id },
};
```

Only add link values for actions that navigate to a page. Product lifecycle actions are buttons, so they do not need this edit-link mapping.

### 5. Record the event when performing an action

When application code creates or edits the target, create the corresponding event using the target, action enum value, and current office context, then add it to the data context. Product does this in `ProductBuilder.SetupNewEvent`:

```csharp
var newEvent = new ProductEvent(new(
    product,
    isEdit ? ProductAction.EditProduct : ProductAction.CreateProductByCreatePage,
    OfficeContext));
OfficeContext.DbContext.Add(newEvent);
```

For a new target, Product assigns the creation event after saving so the event can be linked as `CreationEvent`. For edits, it records the tracked changes in the event's `ChangeLog`. Adapt event creation and persistence to your own create/edit workflow; use the action enum member that describes the operation.

### 6. Register and render the Options card

Add an Options card entry to the entity's `[CardContainer]` enum. Mark it `[Card]`, then include it in the details view's card list. Product uses `ProductDetailsCard.Options` in [Details.cshtml](./WMM.Other/Views/Products/Partial/Details.cshtml).

In the corresponding `Details.Options.cshtml` partial, render the card and ask the helper to add buttons for the selected target:

```cshtml
@model ProductDashboardViewModel
<card asp-for="@ProductDetailsCard.Options">
    @(await Html.AddOfficeActionButtons<OptionsCardAttribute>(Model.Selected))
</card>
```

This is the pattern in [Details.Options.cshtml](./WMM.Other/Views/Products/Partial/Details.Options.cshtml). Actions must have `[OptionsCard]` to be included by this helper. The view model must provide the selected target, as `ProductDashboardViewModel.Selected` does.

### 7. Check the end-to-end wiring

- The target's `OfficeActionTarget` attribute references the correct action enum and event type.
- The target implements `IOfficeActionTarget` with its real key, lifecycle, and event collection.
- The event references the same target type and returns the correct action enum from `OfficeActionEnum`.
- Every action has the intended operation, lifecycle transition, description requirement, and presentation attributes.
- Interactive actions have the correct manner-container interface; the container is registered and can load the requested target.
- Link actions have matching `OfficeActionLinkValues` route data.
- Create/edit code constructs and saves events for the correct action.
- The Options card is registered, included in the details view, and its partial calls `AddOfficeActionButtons` for the selected target.
