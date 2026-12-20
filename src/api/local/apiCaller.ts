import { safeParse } from "../../utils/parse/parse.utils";

const apiCall = (verb: "GET", location: string, signal?: AbortSignal) => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const url = location;

    xhr.open(verb, url, true);

    signal?.addEventListener("abort", () => {
      xhr.abort();
    });

    xhr.onload = () => {
      resolve(safeParse(xhr.responseText));
    };

    xhr.onabort = () =>
      reject({ error: "Request aborted", status: xhr.status });
    xhr.ontimeout = () =>
      reject({ error: "Request timeout", status: xhr.status });
    xhr.onerror = () =>
      reject({ error: "Request could not send", status: xhr.status });

    xhr.send();
  });
};

export default apiCall;
