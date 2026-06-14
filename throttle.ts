type myFn = (e: object) => void;

function throttle(fn: myFn, delay: number): myFn {
  let shouldWait = false;

  return function (e: object) {
    if (shouldWait) return;

    fn(e);
    shouldWait = true;

    setTimeout(() => {
      shouldWait = false;
    }, delay);
  };
}

function throttleV2(fn, delay) {
  let shouldWait = false;
  let waitingArgs: any = null;

  const timeoutFunc = () => {
    if (waitingArgs === null) {
      shouldWait = false;
    } else {
      fn(...waitingArgs);
      waitingArgs = null;

      setTimeout(timeoutFunc, delay);
    }
  };

  return (...args) => {
    if (shouldWait) {
      waitingArgs = null;
      return;
    }

    fn(...args);
    shouldWait = true;
    setTimeout(timeoutFunc, delay);
  };
}
