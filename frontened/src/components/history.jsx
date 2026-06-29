import api from "../services/api";

function History({ history, fetchHistory }) {
  const deleteOne = async (id) => {
    try {
      await api.delete(`/calculations/${id}`);

      fetchHistory();
    } catch (error) {
      console.log(error);
    }
  };

  const clearAll = async () => {
    try {
      await api.delete("/calculations");

      fetchHistory();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h3 className="text-xl mb-3">
        History
      </h3>

      {history.map((item) => (
        <div
          key={item._id}
          className="border p-3 mb-2 flex justify-between"
        >
          <span>
            {item.expression} = {item.result}
          </span>

          <button
            onClick={() =>
              deleteOne(item._id)
            }
            className="bg-red-500 text-white px-2"
          >
            Delete
          </button>
        </div>
      ))}

      {history.length > 0 && (
        <button
          onClick={clearAll}
          className="bg-black text-white p-2 mt-3"
        >
          Clear All
        </button>
      )}
    </div>
  );
}

export default History;