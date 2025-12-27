import "../styles/MainDashboard.scss";

function MainDashboard({ boards }) {
  return (
    <div className="main-dashboard">
      <div className="container">
        <h2 className="title">Моя доска</h2>

        <div className="boards-grid">
        {boards.map((board) => {
          const statusMap = {
            active: "Активна",
            completed: "Завершена",
            archived: "В архиве",
          };
          const statusLabel = statusMap[board.status] || board.status;

          return (
          <div
            key={board.id}
            className="board bg-slate-800 p-4 border border-slate-700 rounded-xl hover:border-blue-500 hover:shadow"
          >
            <button className="edit-btn">✎</button>
            <div className="board-accent" aria-hidden="true"></div>
            <div
              className={`board-status status-${board.status || "active"}`}
              aria-label={`Статус: ${statusLabel}`}
            >
              {statusLabel}
            </div>
            <h3 className="text-lg font-semibold text-white">{board.title}</h3>
            <p className="text-gray-400">{board.description}</p>
            <div className="board-footer">
              <div className="board-stats">
                {(() => {
                  const tasks = board.tasks ?? 0;
                  const notes = board.notes ?? 0;

                  const taskText =
                    tasks % 10 === 1 && tasks % 100 !== 11
                      ? "задача"
                      : tasks % 10 >= 2 &&
                        tasks % 10 <= 4 &&
                        (tasks % 100 < 10 || tasks % 100 >= 20)
                      ? "задачи"
                      : "задач";

                  const noteText =
                    notes % 10 === 1 && notes % 100 !== 11
                      ? "заметка"
                      : notes % 10 >= 2 &&
                        notes % 10 <= 4 &&
                        (notes % 100 < 10 || notes % 100 >= 20)
                      ? "заметки"
                      : "заметок";

                  return `${tasks} ${taskText} • ${notes} ${noteText}`;
                })()}
              </div>
              <div className="board-date text-gray-400">
                Создан: {board.createdAt}
              </div>
            </div>
          </div>
        )})}
        </div>
      </div>
    </div>
  );
}

export default MainDashboard;
