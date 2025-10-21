import Greeting from "./StatelessComponent";

function withLogger(WrappedComponent) {
  return function EnhancedComponent(props) {
    console.log(`Rendering ${WrappedComponent.name} with props:`, props);
    return <WrappedComponent {...props} />;
  };
}

const GreetingWithLogger = withLogger(Greeting);

export default GreetingWithLogger