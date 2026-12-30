using Adel.Services;

namespace WMM.Common;

public class SeededNetworkTestProvider(IServiceProvider serviceProvider) : OfficeSeededNetworkTestProvider(serviceProvider)
{
}