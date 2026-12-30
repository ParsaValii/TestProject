namespace WMM.ProductNS;

public enum ProductAction
{
    NotSet,

    [ForEventOnly]
    [Create]
    CreateProductByCreatePage,

    [OfficeActionMannerContainer(typeof(IProductMannerContainer))]
    [Edit]
    [OptionsCard]
    [ProductAction(
        AsLink = true,
        ButtonOrder = 50
    )]
    EditProduct,

    [OfficeActionMannerContainer(typeof(IProductMannerContainer))]
    [ProductAction(
        From = ProductLifeCycle.Active,
        To = ProductLifeCycle.Deactive,
        Sense = Sense.Danger,
        Icon = "fa fa-eye-slash"
    )]
    [WithRequiredDescription]
    [OptionsCard]
    DeactivateProduct,

    [OfficeActionMannerContainer(typeof(IProductMannerContainer))]
    [ProductAction(
        From = ProductLifeCycle.Deactive,
        To = ProductLifeCycle.Active,
        Sense = Sense.Success,
        Icon = "fa fa-eye"
    )]
    [WithRequiredDescription]
    [OptionsCard]
    ActivateProduct,
}

public interface IProductMannerContainer : IOfficeActionMannerContainer;

public class ProductActionAttribute : OfficeActionAttribute<Product, ProductAction, ProductLifeCycle>;