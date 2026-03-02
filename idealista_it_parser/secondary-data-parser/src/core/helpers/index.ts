const formDataBuilder = (data: any) => {
  const formData = new FormData();

  const keys = Object.keys(data);
  const values: any[] = Object.values(data);

  keys.forEach((key, index) => {
    formData.append(key, values[index]);
  });

  return formData;
};

const getRandomNumber = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const delay = async (delay: number) => await new Promise((resolve) => setTimeout(resolve, delay));

const stripTags = (text: string) => {
  if (typeof text === 'string') {
    return text.replace(/(<([^>]+)>)/gi, '');
  }

  return text;
};

const sortObjectKeys = (obj: any) => {
  const sortedKeys = Object.keys(obj).sort();
  const sortedObj = {};
  for (const key of sortedKeys) {
    sortedObj[key] = obj[key];
  }
  return sortedObj;
};

const getSearchParams = (params: any) => {
  return new URLSearchParams(params).toString();
};

const mapDataToSortSearchParams = (data: any) => {
  const sortObject = sortObjectKeys(data);
  const sortSearchParams = getSearchParams(sortObject);
  const searchParams = getSearchParams(data);
  return { sortSearchParams, searchParams };
};

const textPrettify = (message: any) => {
  return JSON.stringify(message, null, '\t');
};

const isSomeIncludes = (value: string | number, list: string[]) => {
  return list.some((str) => String(value).includes(str));
};

const extractStatusCodeFromError = (error: any): string => {
  return (
    error?.message
      ?.match(/statusCode=\d+/)
      ?.at(0)
      .split('=')
      .at(-1) ||
    (error?.response?.statusCode && String(error.response.statusCode)) ||
    null
  );
};

const isJSONStringAnObject = (str: string) => {
  try {
    const parsed = JSON.parse(str);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed);
  } catch (e) {
    return false;
  }
};

export default {
  formDataBuilder,
  getRandomNumber,
  delay,
  stripTags,
  isSomeIncludes,
  isJSONStringAnObject,
  extractStatusCodeFromError,
  sortObjectKeys,
  getSearchParams,
  mapDataToSortSearchParams,
  textPrettify,
};
