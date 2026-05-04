const KEY = "4f38c85b0525c2b9f0b6af2094243be3";
const API_PREFIX = "https://apis.tianapi.com";
export const $fetch = async (api, options = {}) => {
  // 设置超时
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10 * 1000);
  try {
    const response = await fetch(api, {
      signal: controller.signal,
      ...options,
    });
    const { status } = response;
    if (status === 200) {
      return response.json();
    }
    // 只有200才算作成功，其它都当作异常
    throw new Error(`${status}`);
  } catch (error) {
    const { message } = error;
    console.log("error", message);
  } finally {
    clearTimeout(timeoutId);
  }
};

export const $get = (api, params = {}) => {
  const obj = { ...params, key: KEY };
  const queryArr = Object.entries(obj).map(([k, v]) => `${k}=${v}`);
  const queryStr = queryArr.length ? `?${queryArr.join("&")}` : "";
  return $fetch(`${API_PREFIX}${api}${queryStr}`);
};

export const $post = (api, params = {}) => {
  return $fetch(`${API_PREFIX}${api}`, {
    method: "POST",
    body: JSON.stringify(params),
  });
};
