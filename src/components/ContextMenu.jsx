function ContextMenu({
  menuPosition,
  setMenuPosition,
  expenses,
  setExpenses,
  rowId,
  setExpense,
  setEditingRowId
}) {
  // console.log(menuPosition);

  if (!menuPosition.left) return;
  return (
    <div className="context-menu" style={menuPosition}>
      <div
        onClick={() => {
          // console.log("Editing");
          // console.log(rowId);
          const { title, category, amount} = expenses.find((expense)=> expense.id === rowId)
          // console.log(title, category, amount);
          setEditingRowId(rowId)
          setExpense({ title, category, amount});
          setMenuPosition({});
        }}
      >
        Edit
      </div>
      <div
        onClick={() => {
          // console.log("Deleting")
          setExpenses((prevState) =>
            prevState.filter((expense) => expense.id !== rowId)
          );
          setMenuPosition({});
        }}
      >
        Delete
      </div>
    </div>
  );
}

export default ContextMenu;
