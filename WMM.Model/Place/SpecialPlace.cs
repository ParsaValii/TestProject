namespace WMM.PlaceNS;

public enum SpecialPlace
{
    [NoDisplay]
    NotSet,
}

[AttributeUsage(AttributeTargets.Field)]
public class SpecialPlaceAttribute(PlaceType type, string code) : Attribute
{
    public PlaceType Type { get; } = type is PlaceType.NotSet ? throw new Exception($"SpecialPlace.Type can not be '{nameof(PlaceType.NotSet)}'") : type;

    public string Code { get; } = code;
}
