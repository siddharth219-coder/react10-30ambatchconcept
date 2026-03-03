import "./table.css"

const Table = ({ products }) => {
  return (
    <div>
      {/* <h2>Product Table</h2> */}

      <table >
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Product Image</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td><img src={item.image} width={100} alt="product image" /></td>
              <td><button>delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table