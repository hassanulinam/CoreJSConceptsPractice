type bouncerFn = (searchTerm: string | number) => void;
function debounce(fn: bouncerFn, delay: number): bouncerFn {
  let timer: number;

  return function (st: string | number) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(st);
    }, delay);
  };
}

const trigger = debounce((st) => {
  console.log(st);
}, 100);
trigger("Hello world");
trigger("Cancel Hello");
trigger("123->23432");
