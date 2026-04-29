import { useEffect, useState } from 'react';
import { Plus, Edit, Trash } from 'lucide-react';
import { camerasData } from '../data/dummyData';

const CameraManager = () => {
  const [cameras, setCameras] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', location: '', status: 'active', streamUrl: '' });

  useEffect(() => {
    // Using dummy data
    setCameras(camerasData);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      setCameras(cameras.map(cam => cam.id === editing.id ? { ...form, id: editing.id } : cam));
    } else {
      const newCamera = { ...form, id: cameras.length + 1 };
      setCameras([...cameras, newCamera]);
    }
    setShowModal(false);
    setForm({ name: '', location: '', status: 'active', streamUrl: '' });
    setEditing(null);
  };

  const handleDelete = (id) => {
    setCameras(cameras.filter(cam => cam.id !== id));
  };

  const handleEdit = (camera) => {
    setForm(camera);
    setEditing(camera);
    setShowModal(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Camera Manager</h1>
        <button onClick={() => setShowModal(true)} className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center">
          <Plus className="mr-2" /> Add Camera
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cameras.map((camera) => (
          <div key={camera.id} className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-semibold">{camera.name}</h3>
            <p>Location: {camera.location}</p>
            <p>Status: <span className={camera.status === 'active' ? 'text-green-500' : 'text-red-500'}>{camera.status}</span></p>
            {camera.streamUrl && <iframe src={camera.streamUrl} className="w-full h-32 mt-2" />}
            <div className="flex justify-end mt-4">
              <button onClick={() => handleEdit(camera)} className="text-blue-500 mr-2"><Edit /></button>
              <button onClick={() => handleDelete(camera.id)} className="text-red-500"><Trash /></button>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">{editing ? 'Edit Camera' : 'Add Camera'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label>Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border rounded" required />
              </div>
              <div className="mb-4">
                <label>Location</label>
                <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full px-3 py-2 border rounded" required />
              </div>
              <div className="mb-4">
                <label>Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2 border rounded">
                  <option value="active">Active</option>
                  <option value="offline">Offline</option>
                </select>
              </div>
              <div className="mb-4">
                <label>Stream URL</label>
                <input type="url" value={form.streamUrl} onChange={(e) => setForm({ ...form, streamUrl: e.target.value })} className="w-full px-3 py-2 border rounded" />
              </div>
              <div className="flex justify-end">
                <button type="button" onClick={() => setShowModal(false)} className="mr-2 px-4 py-2 border rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraManager;