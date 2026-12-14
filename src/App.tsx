import { useState } from 'react'
import './App.css'

  interface FormDataProps {
    name: string,
    age: string,
    description: string,
    region: string,
    savEnabled: boolean,
    profession: string,
    ancient: boolean
  }

function App() {

  const [formData, setFormData] = useState<FormDataProps>({    
    name: "",
    age: "",
    description: "",
    region: "",
    savEnabled: false,
    profession: "",
    ancient: false 
  });

  const [validFormData, setValidFormData] = useState<FormDataProps>();

  const [validForm, setValidForm] = useState(false);

  const [errors, setErrors] = useState({
    nameError: "",
    ageError: "",
    descriptionError: ""
  })

  function handleSubmit(e : React.MouseEvent) {
    if (validateForm()) {
      setValidFormData(formData);
      console.log("VALID");
    }
    else {
      console.log("!VALID");
    }
  }

  function handleChange(e : React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const name = e.target.name;

    const value = e.target.type === 'checkbox' 
    ? (e.target as HTMLInputElement).checked 
    : e.target.value;

    setFormData(
      prev => ({
        ...prev, [name]: value
      }));
  }

  function validateForm() {
    var hasErrors = false;

    const newErrors = {
      nameError: "",
      ageError: "",
      descriptionError: ""
    };

    if (formData.name.length < 3 || formData.name.length > 20) {
      newErrors.nameError = "name length should be between 3 and 20";
      hasErrors = true;
    }

    if (!Number.isInteger(Number(formData.age))) {
      newErrors.ageError = "age should be a number";
      hasErrors = true;
    }

    if (Number(formData.age) <= 0) {
      newErrors.ageError = "age should be bigger than 0";
      hasErrors = true;
    }

    if (formData.description.length >= 200) {
      newErrors.descriptionError = "description length should be less then 200"
      hasErrors = true;
    }

    setErrors(newErrors);

    setValidForm(!hasErrors);

    return !hasErrors;
  }

  return (
    <>
    <div className='column'>
      <form>
      <label>name:</label> <input name="name" type="text" id="name" value={formData.name} onChange={(e) => handleChange(e)}></input>
      <p className='error'>{errors.nameError}</p>

      <label>age:</label> <input name="age" type="number" id="age" value={formData.age} onChange={(e) => handleChange(e)}></input>
      <p className='error'>{errors.ageError}</p>

      <label>description:</label> <textarea name="description" id="description" value={formData.description} onChange={(e) => handleChange(e)}></textarea>
      <p className='error'>{errors.descriptionError}</p>

        <label>region of origin:</label>
        <select name="region" id="region" value={formData.region} onChange={(e) => handleChange(e)}>
          <option id="keltania">Keltania</option>
          <option id="felgrad">Felgrad</option>
          <option id="gettar">Gettar</option>
          <option id="terstram">Terstram</option>
          <option id="zerahia">Zerahia</option>
        </select>

        <label>can use sav:<input name="savEnabled" type='checkbox' id="savEnabled" checked={formData.savEnabled} onChange={(e) => handleChange(e)}></input></label>

        <label>profession:</label>
        <select name="profession" id="profession" value={formData.profession} onChange={(e) => handleChange(e)}>
          <option value="mage">Ancient Mage</option>
          <option value="warrior">Warrior</option>
          <option value="healer">Healer</option>
          <option value="trader">Trader</option>
        </select>

        <label>ancient blood:<input name="ancient" type='checkbox' id="ancient" checked={formData.ancient} onChange={(e) => handleChange(e)}></input></label>

        <button name="submit" type="button" onClick={(e) => handleSubmit(e)}>create</button>
      </form>
    </div>

    <div className='column'>
      {validForm && validFormData && (
        <CharacterCard {...validFormData} />
      )}
    </div>
    </>
  )
}

function CharacterCard( props : FormDataProps) {
    return (
      <>
      <p>{props.name}</p>
      <p>{props.age} years old</p>
      <p>{props.description}</p>
      <p>from {props.region}</p>
      <p>{ props.savEnabled ? "can use sav" : "cannot use sav" }</p>
      <p>profession: {props.profession}</p>
      <p>{ props.ancient ? "has ancient blood" : "has normal blood" }</p>
      </>
    )
  }

export default App
