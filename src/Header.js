function Header({ onSelect }) {
  return (
    <div className="d-flex justify-content-between align-items-center bg-primary text-white p-3">
      <h2>Student Dashboard</h2>
      <ul className="nav">
        <li className="nav-item">
          <button className="nav-link btn text-white" onClick={() => onSelect()}>Home</button>
        </li>
        <li className="nav-item">
          <button className="nav-link btn text-white" onClick={() => onSelect('add')}>Add</button>
        </li>
        <li className="nav-item">
          <button className="nav-link btn text-white" onClick={() => onSelect('edit')}>Edit</button>
        </li>
        <li className="nav-item">
          <button className="nav-link btn text-white" onClick={() => onSelect('delete')}>Delete</button>
        </li>
      </ul>
    </div>
  );
}
export default Header;
