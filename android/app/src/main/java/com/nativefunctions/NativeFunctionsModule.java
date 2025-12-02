package com.nativefunctions;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.ReactApplicationContext;

public class NativeFunctionsModule extends NativeFuctionsSpec {

    public static final String NAME = "NativeFunctions";

    public NativeFunctionsModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String hello(String value) {
        return "Hi! " + value;
    }

    @NonNull
    @Override
    public String getName() {
        return NAME;
    }
}
