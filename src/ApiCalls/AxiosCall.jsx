import axios from "axios";

const api = axios.create({ baseURL: 'http://localhost/data-table/php/' });
export const getdata = () => {
  return api.get("get.php");
}
export const deletedata = ( data ) => {
  return api.delete("delete.php", {data});
}
export const editdata = ( data ) => {
  return api.put("edit.php", data);
}