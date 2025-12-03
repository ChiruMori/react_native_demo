#include "NativeSampleModule.h"

namespace facebook::react {

NativeSampleModule::NativeSampleModule(std::shared_ptr<CallInvoker> jsInvoker)
    : NativeCppFunctionsCxxSpec(std::move(jsInvoker)) {}

std::string NativeSampleModule::helloCpp(jsi::Runtime& rt, std::string input) {
  return "Hello cpp! " + input;
}

} // namespace facebook::react