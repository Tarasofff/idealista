const delay = async (delay: number) => await new Promise((resolve) => setTimeout(resolve, delay));

const stripTags = (text: string) => {
  if (typeof text === 'string') {
    return text.replace(/(<([^>]+)>)/gi, '');
  }

  return text;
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

const isSomeIncludes = (value: string | number, list: string[]) => {
  return list.some((str) => String(value).includes(str));
};

const replaceObjectValuesByKeywordInKey = (obj: object, keywordInKey: string, replaceValue: string) => {
  if (typeof obj !== 'object' || obj === null) {
    return obj;
  }

  const result = Array.isArray(obj) ? [] : {};

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      if (typeof obj[key] === 'object') {
        result[key] = replaceObjectValuesByKeywordInKey(obj[key], keywordInKey, replaceValue);
      } else if (key.toLowerCase().includes(keywordInKey)) {
        result[key] = replaceValue;
      } else {
        result[key] = obj[key];
      }
    }
  }

  return result;
};

export default {
  delay,
  arrayIncludesSubstring,
  replaceObjectValuesByKeywordInKey,
  stripTags,
  textPrettify,
  isJSONStringAnObject,
  isSomeIncludes,
};
