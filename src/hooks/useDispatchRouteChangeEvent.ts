import { useEffect } from "react";

type DispatchRouteChangeEventProps<T> = {
  data: T;
  eventName?: string;
};

const useDispatchRouteChangeEvent = <T>({
  data,
  eventName = "@gruposc-navbar/action/route-change",
}: DispatchRouteChangeEventProps<T>) => {
  useEffect(() => {
    const event = new CustomEvent(eventName, {
      detail: { ...data },
    });

    window.dispatchEvent(event);
  }, [data, eventName]);
};

export default useDispatchRouteChangeEvent;
