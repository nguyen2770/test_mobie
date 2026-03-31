import { post, get, patch, deleteRequest } from "./restApi";
import { baseURL } from "./config";

export const createSchedulePreventiveSparePartRequest = (payload) => {
  return post(`schedulePreventiveTaskRequestSparepart/create`, {
    ...payload,
  });
};
export const getListSchedulePrevetiveTaskSparePartRequests = (payload) => {
  return patch(`schedulePreventiveTaskRequestSparepart/get-list`, {
    ...payload,
  });
};
