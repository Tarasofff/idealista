const getRandomNumber = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const delay = async (delay: number) => await new Promise((resolve) => setTimeout(resolve, delay));

const stripTags = (text: string) => {
  if (typeof text === 'string') {
    return text.replace(/(<([^>]+)>)/gi, '');
  }

  return text;
};

const isSomeIncludes = (value: string | number, list: string[]) => {
  return list.some((str) => String(value).includes(str));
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

const arrayIncludesSubstring = (array: string[], str: string) => array.some((item) => item?.includes(str));

const isJSONStringAnObject = (str: string) => {
  try {
    const parsed = JSON.parse(str);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed);
  } catch (e) {
    return false;
  }
};

export default {
  getRandomNumber,
  delay,
  arrayIncludesSubstring,
  stripTags,
  sortObjectKeys,
  getSearchParams,
  mapDataToSortSearchParams,
  textPrettify,
  isSomeIncludes,
  isJSONStringAnObject,
};
