import { useState, useEffect} from 'react';
import Button from '../components/primary-btn';

const Datatable = () => {
  const [data, setData] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [btnLabel, setBtnLabel] = useState('Add user');
  const [isEdit, setIsEdit] = useState(false);
  const [formObj, setFormObj] = useState({
    title: '',
    category: '',
    price: '',
    id: '',
  });

  useEffect(() => {
    fetching();
  }, []);

  function fetching() {
    fetch('http://localhost/php/kaosar/learning/api.php', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    })
      .then(response => response.json())
      .then(data => {
        setData(data);
      })
      .catch(err => console.error(err));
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

  function addMember(information) {
    console.log(JSON.stringify(information));
    fetch('http://localhost/data-table/php/post.php', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(information),
    })
      .then(closeModal(true))
      .then(() => fetching())
      .catch(err => console.error(err));
  }

  function updateMember(information) {
    console.log('Updating user:', JSON.stringify(information));
    fetch('http://localhost/data-table/php/put.php', {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(information),
    })
      .then(() => {
        fetching();
        closeModal(true);
        setIsEdit(false);
        setFormObj({ title: '', category: '', price: '', id: '' });
      })
      .catch(err => console.error('Update failed:', err));
  }

  function editInfo(id) {
    const userToEdit = data.find(item => item.id === id);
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

  function deleteInfo(idn) {
    const information = {
      id: idn,
    };

    fetch('http://localhost/data-table/php/delete.php', {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(information),
    })
      .then(() => fetching())
      .catch(err => console.error(err));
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
              {data.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center p-4 text-gray-500 italic"
                  >
                    No data available in table
                  </td>
                </tr>
              ) : (
                data.map(staff => (
                  <tr key={staff.id} className="border-b border-gray-200">
                    <td className="border p-2">{staff.id}</td>
                    <td className="border p-2">{staff.title}</td>
                    <td className="border p-2">{staff.category}</td>
                    <td className="border p-2">${staff.price}</td>
                    <td className="border p-2">
                      <div className="flex gap-2">
                        <button
                          onClick={() => editInfo(staff.id)}
                          className="bg-yellow-400 text-black px-3 py-1 hover:bg-[#e6cd44] border border-black cursor-pointer transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteInfo(staff.id)}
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
      </div>
    </div>
  );
};

export default Datatable;
