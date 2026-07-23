import { Link } from "react-router-dom";

function Pages() {
  const pages = [
    {
      id: 1,
      title: "Home Page",
      slug: "home",
    },
    {
      id: 2,
      title: "About Us",
      slug: "about",
    },
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h1>Manage Pages</h1>

      <Link to="/create-page">
        <button>Create New Page</button>
      </Link>

      <br />
      <br />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Slug</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {pages.map((page) => (
            <tr key={page.id}>
              <td>{page.id}</td>
              <td>{page.title}</td>
              <td>{page.slug}</td>

              <td>
                <Link to={`/edit-page/${page.id}`}>
                  <button>Edit</button>
                </Link>

                {" "}

                <button>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      <Link to="/dashboard">
        Back to Dashboard
      </Link>
    </div>
  );
}

export default Pages;