using static Adel.EnumInitiator;

namespace WMM.Common
{
    [EnumViewGeneration(enabled: false)]
    public enum CommentReference
    {
        NotSet,

        TemporaryForAccounting,
    }
}

// Prevent errors
namespace WMM.Person { }
namespace WMM.PlaceNS { }
namespace WMM.ProductNS { }
namespace WMM.TradeNS { }
