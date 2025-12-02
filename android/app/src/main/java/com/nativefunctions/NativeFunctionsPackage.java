package com.nativefunctions;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.facebook.react.BaseReactPackage;
import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.module.model.ReactModuleInfo;
import com.facebook.react.module.model.ReactModuleInfoProvider;

import java.util.HashMap;
import java.util.Map;

public class NativeFunctionsPackage extends BaseReactPackage {
    @Nullable
    @Override
    public NativeModule getModule(@NonNull String s, @NonNull ReactApplicationContext reactApplicationContext) {
        if (NativeFunctionsModule.NAME.equals(s)) {
            return new NativeFunctionsModule(reactApplicationContext);
        } else {
            return null;
        }
    }

    @NonNull
    @Override
    public ReactModuleInfoProvider getReactModuleInfoProvider() {
        return () -> {
            Map<String, ReactModuleInfo> map = new HashMap<>();
            map.put(NativeFunctionsModule.NAME, new ReactModuleInfo(
                    NativeFunctionsModule.NAME,       // name
                    NativeFunctionsModule.NAME,       // className
                    false, // canOverrideExistingModule
                    false, // needsEagerInit
                    false, // isCXXModule
                    true   // isTurboModule
            ));
            return map;
        };
    }
}
