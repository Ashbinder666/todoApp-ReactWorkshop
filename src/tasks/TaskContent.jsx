import React from "react";

const TaskContent = () => {
  return (
    <div>
      <HeaderContent />
      <div className="container-lg d-flex flex-column justify-content-center p-3">
        <Form />
        <TodoCard />
      </div>
    </div>
  );
};

const HeaderContent = () => (
  <div className="container-fluid px-4 mt-3">
    <div className="row">
      <div className="col-sm-4 fw-bold"><h1>Tasks</h1>
      </div>
      <div className="col-sm-4 text-center">
        <div className="input-group mb-3">
<input type="text" className="form-control border-end-0" placeholder="Search tasks..." />
            <span className="input-group-text bg-white">
              <i className="bi bi-search"></i>
            </span>
        </div>
      </div>
    </div>
    <hr />
  </div>
);

const Form = () => (
  <div>
      <form id="todoForm" noValidate className="bg-white rounded border shadow-sm p-3">
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Title</label>
          <input type="text" className="form-control" id="title" />
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description</label>
          <textarea className="form-control" id="description" rows="3"></textarea>
        </div>
        <div className="row">
          <div className="col-sm mb-3">
            <label htmlFor="date" className="form-label">Due Date</label>
            <input type="date" id="date" className="form-control" />
          </div>
          <div className="col-sm mb-3">
            <label htmlFor="assignIput" className="form-label">Assign to Person (Optional)</label>
            <select id="assignIput" className="form-select" aria-label="Default select example">
              <option selected>-- Select Person (Optional) --</option>
              <option value="person 1">Person 1</option>
              <option value="person 2">person 1</option>
              <option value="person 3">person 1</option>
            </select>
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="attachmentInput" className="form-label">Attachments</label>
          <div className="input-group">
            <input className="form-control" type="file" id="attachmentInput" multiple />
            <button className="btn btn-outline-secondary" type="btn-close">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
              </svg>
            </button>
          </div>
        </div>
        <div className="border rounded p-3 mb-3" style={{minHeight: "60px"}}>
          {/* Attachment previews will go here later */}
        </div>
        <button type="submit" className="btn btn-primary d-flex align-items-center gap-1 ms-auto">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"/>
          </svg>
          Add Todo
        </button>
      </form>
    </div>
);

const TodoCard = () => (
  <div className="card border shadow-sm mt-4 mb-5">
    <div className="card-header bg-white d-flex justify-content-between align-items-center p-3">
      {/* no padding in sketch */}
      <h2 className="h5 mb-0">Todos</h2>
      <div className="btn-group" aria-label="Filter">
        <button type="button" className="btn btn-sm btn-outline-secondary">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
            <path d="M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5zm1 .5v1.308l4.372 4.858A.5.5 0 0 1 7 8.5v5.306l2-.666V8.5a.5.5 0 0 1 .128-.334L13.5 3.308V2z"/>
          </svg>
        </button>
        <button type="button" className="btn btn-sm btn-outline-secondary">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
            <path d="M3.5 2.5a.5.5 0 0 0-1 0v8.793l-1.146-1.147a.5.5 0 0 0-.708.708l2 1.999.007.007a.497.497 0 0 0 .7-.006l2-2a.5.5 0 0 0-.707-.708L3.5 11.293zm3.5 1a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M7.5 6a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1z"/>
          </svg>
        </button>
      </div>
    </div>

    <ul id="todoList" className="list-group list-group-flush">
      {/* JS renders here */}
    </ul>
  </div>
);

export default TaskContent;
