import { useState } from "react";
import Input from "./Input";
import Select from "./Select";

function ExpenseForm({ setExpenses, expense, setExpense, editingRowId,  setEditingRowId }) {
 

  const [errors, setErrors] = useState({});

  const validationConfig = {
    title: [
      { required: true, message: "Please enter Title" },
      { minLength: 2, message: "Title should be at least 2 characters long" },
    ],
    category: [{ required: true, message: "Please select a Category" }],
    amount: [
      { required: true, message: "Please enter an Amount" },
      { pattern: /^(0|[1-9]\d*)(\.\d+)?$/, message: "Please enter Amount in Number" },
    ],
  };

  const validate = (formData) => {
    const errorsData = {};

    Object.entries(formData).forEach(([key, value]) => {
      validationConfig[key].some((rule) => {
        if (rule.required && !value) {
          errorsData[key] = rule.message;
          return true;
        }

        if (rule.pattern && !rule.pattern.test(value)) {
          errorsData[key] = rule.message;
          return true;
        }
        if (rule.minLength && value.length < rule.minLength) {
          errorsData[key] = rule.message;
          return true;
        }
      });
    });

    setErrors(errorsData);
    return errorsData;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); //prevent page reload
    const validateResult = validate(expense);

    if (Object.keys(validateResult).length) return;

    if (!expense.title) return;

    if(editingRowId){
      setExpenses((previousState) => previousState.map((previousExpense)=>{
       if( previousExpense.id === editingRowId){
          return {...expense, id: editingRowId}
       }
       return previousExpense
      }))
      setExpense({
      title: "",
      category: "",
      amount: "",
    });
      setEditingRowId("")
      return
    }


    setExpenses((prevState) => [
      ...prevState,
      { ...expense, id: crypto.randomUUID() },
    ]);
    setExpense({
      title: "",
      category: "",
      amount: "",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExpense((prevSate) => ({ ...prevSate, [name]: value }));
    setErrors({});
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <Input
        label="Title"
        id="title"
        name="title"
        value={expense.title}
        onChange={handleChange}
        error={errors.title}
      />

      <Select
        label="Category"
        id="category"
        name="category"
        value={expense.category}
        onChange={handleChange}
        error={errors.category}
        options={["Grocery", "Clothes", "Bills", "Education", "Medicine"]}
        defaultOption="Select a Category"
      />

      <Input
        label="Amount"
        id="amount"
        name="amount"
        value={expense.amount}
        onChange={handleChange}
        error={errors.amount}
      />
      <button className="add-btn">{editingRowId ? "Save": "Add"}</button>
    </form>
  );
}

export default ExpenseForm;
