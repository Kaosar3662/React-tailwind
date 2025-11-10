/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react';
import Button from '../components/primary-btn';
import Pagination from '../components/Pagination';
import { editdata, getdata, adddata, deletedata } from '../ApiCalls/AxiosCall';

const Datatable = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [btnLabel, setBtnLabel] = useState('Add user');
  const [currentPage, setCurrentPage] = useState(1);
  const [postperpage, setPostperpage] = useState(3);
  const [isEdit, setIsEdit] = useState(false);
  const [formObj, setFormObj] = useState({
    title: '',
    category: '',
    price: '',
    id: '',
  });

  useEffect(() => {
    setFilteredData(data);
  }, [data]);

  const lastProductIndex = currentPage * postperpage;
  const firstProductIndex = lastProductIndex - postperpage;
  const dataToShow = filteredData.slice(firstProductIndex, lastProductIndex);

  useEffect(() => {
    fetching();
  }, []);

  function searchFunction(e) {
    const query = e.target.value.toLowerCase();
    setSearch(query);
    const searchData = data.filter(item =>
      item.title.toLowerCase().includes(query)
    );
    setFilteredData(searchData);
    setCurrentPage(1);
  }
  async function fetching() {
    // fetch('http://localhost/php/kaosar/learning/api.php', {
    //   method: 'GET',
    //   headers: {
    //     Accept: 'application/json',
    //     'Content-Type': 'application/json',
    //   },
    // })
    //   .then(response => response.json())
    //   .then(data => {
    //     setData(data);
    //   })
    //   .catch(err => console.error(err));
    try {
      const res = await getdata();
      setData(res.data);
    } catch (e) {
      console.error(e.response.status);
    }
  }

  function inputChange(key, val) {
    setFormObj(prevObj => ({
      ...prevObj,
      [key]: val,
    }));
  }

  function fSubmit(e) {
    e.preventDefault();
    const copieddata = formObj;
    if (isEdit == false) {
      addMember(copieddata);
    } else {
      updateMember(copieddata);
    }
  }

  function openModal() {
    setModalOpen(true);
    setBtnLabel('Add user');
    setFormObj({ title: '', category: '', price: '', id: '' });
  }

  function closeModal() {
    setModalOpen(false);
  }

  async function addMember(information) {
    //   fetch('http://localhost/data-table/php/post.php', {
    //     method: 'POST',
    //     headers: {
    //       Accept: 'application/json',
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(information),
    //   })
    //     .then(closeModal(true))
    //     .then(() => fetching())
    //     .catch(err => console.error(err));
    try {
      await adddata(information);
      closeModal(true);
      fetching();
    } catch (e) {
      console.error();
      console.error(e.response);
      console.error(e.response);
    }
  }

  async function updateMember(information) {
    // fetch('http://localhost/data-table/php/put.php', {
    //   method: 'PUT',
    //   headers: {
    //     Accept: 'application/json',
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(information),
    // })
    //   .then(() => {
    //     fetching();
    //     closeModal(true);
    //     setIsEdit(false);
    //     setFormObj({ title: '', category: '', price: '', id: '' });
    //   })
    //   .catch(err => console.error('Update failed:', err));
    try {
      await editdata(information);
      fetching();
      closeModal(true);
      setIsEdit(false);
      setFormObj({ title: '', category: '', price: '', id: '' });
    } catch (e) {
      console.error();
      console.error(e.response);
      console.error(e.response);
    }
  }

  function editInfo(id) {
    const userToEdit = filteredData.find(item => item.id === id);
    if (!userToEdit) return;

    setFormObj({
      title: userToEdit.title,
      category: userToEdit.category,
      price: userToEdit.price,
      id: id,
    });

    setModalOpen(true);
    setIsEdit(true);
    setBtnLabel('Save');
  }

  async function deleteInfo(idn) {
    const information = {
      id: idn,
    };

    // fetch('http://localhost/data-table/php/delete.php', {
    //   method: 'DELETE',
    //   headers: {
    //     Accept: 'application/json',
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(information),
    // })
    //   .then(() => fetching())
    //   .catch(err => console.error(err));

    try {
      await deletedata(information);
      fetching();
    } catch (e) {
      // console.error(e.response.status);
    }
  }
  return (
    <div className="container max-w-[1200px] min-w-[800px] mx-6 my-16 flex justify-start">
      {modalOpen && (
        <div
          id="modalOverlay"
          className="fixed inset-0 bg-[#000000d6] flex items-center justify-center z-50"
        >
          <div className="max-w-md w-full flex flex-col bg-gray-100 p-6 mb-8 gap-4 ">
            <p
              className="text-white text-center cursor-pointer bg-red-500 p-2 border "
              onClick={closeModal}
            >
              close
            </p>
            <form className="space-y-4" onSubmit={fSubmit}>
              <input
                type="text"
                id="title-input"
                placeholder="title"
                value={formObj.title}
                onChange={e => {
                  inputChange('title', e.target.value);
                }}
                required
                className="border p-2 w-full "
              />
              <input
                type="text"
                id="category"
                placeholder="category"
                value={formObj.category}
                onChange={e => {
                  inputChange('category', e.target.value);
                }}
                required
                className="border p-2 w-full "
              />
              <input
                type="number"
                id="price"
                placeholder="0"
                value={formObj.price}
                min={0}
                required
                onChange={e => {
                  inputChange('price', e.target.value);
                }}
                className="border p-2 w-full "
              />
              <button
                type="submit"
                className="bg-yellow-400 text-black px-4 py-2 hover:bg-yellow-200 w-full border border-black transition"
              >
                {btnLabel}
              </button>
            </form>
          </div>
        </div>
      )}
      <div className="container flex flex-col gap-8 w-full">
        <section className="flex justify-between items-center w-full">
          <h5 className="text-lg font-semibold">All Products</h5>

          <input
            type="text"
            placeholder="Search here"
            className="border p-2  "
            onChange={e => searchFunction(e)}
          />

          <Button Click={openModal} btnTitle="Add user" />
        </section>

        <section className="mt-0 p-0 w-full overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="border p-2 text-left w-[10%]">Id</th>
                <th className="border p-2 text-left w-[25%]">Title</th>
                <th className="border p-2 text-left w-[25%]">Category</th>
                <th className="border p-2 text-left w-[15%]">Price</th>
                <th className="border p-2 text-left w-[25%]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center p-4 text-gray-500 italic"
                  >
                    No data available in table
                  </td>
                </tr>
              ) : (
                dataToShow.map(items => (
                  <tr key={items.id} className="border-b border-gray-200">
                    <td className="border p-2">{items.id}</td>
                    <td className="border p-2">{items.title}</td>
                    <td className="border p-2">{items.category}</td>
                    <td className="border p-2">${items.price}</td>
                    <td className="border p-2">
                      <div className="flex gap-2">
                        <button
                          onClick={() => editInfo(items.id)}
                          className="bg-yellow-400 text-black px-3 py-1 hover:bg-[#e6cd44] border border-black cursor-pointer transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteInfo(items.id)}
                          className="bg-red-600 text-white px-3 py-1 hover:bg-red-800 border border-black cursor-pointer transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>
        <section className="flex justify-between">
          <h6>Total-Products: {filteredData.length}</h6>
          <div className="grid grid-flow-col gap-2">
            <Pagination
              totalProducts={filteredData.length}
              postperpage={postperpage}
              setCurrentPage={setCurrentPage}
              currentPage={currentPage}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Datatable;
