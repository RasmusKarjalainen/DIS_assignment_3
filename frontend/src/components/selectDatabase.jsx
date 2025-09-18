const SelectDatabase = ({value, setSelectedDatabase}) => {
  return (
    <select value={value} onChange={e => {setSelectedDatabase(e.target.value)}}>
      <option value='Europe'>{'Europe'}</option>
      <option value='Americas'>{'Americas'}</option>
      <option value='Asia'>{'Asia'}</option>
    </select>
  )
}

export default SelectDatabase;