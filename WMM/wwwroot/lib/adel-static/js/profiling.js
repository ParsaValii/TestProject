function profiling_init(func) {
    return { TimeConsumed: Date.now(), FunctionName: func, UserName: userName };
}

function profiling_end(profile) {
    profile.TimeConsumed = Date.now() - profile.TimeConsumed;
    
    try {
        $.post(monitorHub.urls.Create, profile);
    } catch (ignored) {}
}