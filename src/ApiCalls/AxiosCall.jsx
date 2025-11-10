import axios from "axios";

const api = axios.create({ baseURL: 'http://localhost/data-table/php/' });
export const getdata = () => {
  return api.get("get.php");
}
export const deletedata = ( data ) => {
  return api.delete("delete.php", {data});
}
export const editdata = ( data ) => {
  return api.put("put.php", data, {
    headers: { 'Content-Type': 'application/json' }
  }); 
}
export const adddata = ( data ) => {
  return api.post("post.php", data, {
    headers: { 'Content-Type': 'application/json' }
  }); 
}