namespace WMM.Common;

/// Based on <see cref="SmsCauseBase"/>
public enum SmsCauseName
{
    NotSet,

    ResetPasswordByAdmin,

    CreatePersonDiscountAssignment,
}


[EnumInitiator.EnumViewGeneration(enabled: false)]
public enum SmsText
{
    NotSet,
}

public enum AppStoredLogType
{
    NotSet,
}