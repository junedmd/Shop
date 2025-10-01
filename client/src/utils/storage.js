
export const saveAnswer = (sessionId, questionId, answer) => {
  let data = JSON.parse(localStorage.getItem("surveyAnswers")) || {};
  if (!data[sessionId]) data[sessionId] = {};
  data[sessionId][questionId] = answer;
  localStorage.setItem("surveyAnswers", JSON.stringify(data));
};

export const getAnswers = (sessionId) => {
  let data = JSON.parse(localStorage.getItem("surveyAnswers")) || {};
  return data[sessionId] || {};
};
