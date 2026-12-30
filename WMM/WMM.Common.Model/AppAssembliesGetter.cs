namespace WMM.Common;

public class AppAssembliesGetter : IAppAssembliesGetter
{
    //
    // Projects Structure and Naming Rule:
    // Models are (almost) all placed in 'WMM.Model' as separating models is not efficient and not
    // necessary as they can (should) contains only static parts of business.
    // Rest of the projects follow this naming formula: 
    // WMM.[Business Area Name].[Technical Area Name (Optional)]
    // If no Technical Area name is specified it means that it contains rest of the things.
    // 
    // Project Refrencing Rule: 
    // We have three big layer:
    //   1) 'WMM' Project: app entry point where all the thing meet and should contains minimum code.
    //   2) Dynamic Businuesse Projects
    //   3) Model Projects: Static businuesses + some dynamic businuesses that are very handy and small.
    //
    // 'WMM' can refrence any project. Dynamic businuesse projects are free to refrence model projects but
    // can not refrence each other.
    // In Model layer we have 'WMM.Common.Model' that can be refrenced by other model projects. Other model
    // projects should not refrence each other.
    // Only 'WMM.Common.Model' should have a refrence to 'Adel' or other shared-businuesses projects
    // for CI consideration.
    // 
    public List<string> GetAppAssemblyNames() =>
    [
        "WMM.Trade",
        "WMM.Person",
        "WMM.Other",

        "WMM.Common.Utils",

        "WMM.Model",
        "WMM.Common.Model",
    ];
}