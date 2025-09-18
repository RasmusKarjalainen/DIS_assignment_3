import Axios from "axios";

const TestComponent = ({data, dataType, selectedDatabase}) => {
  const headers = {
    song: ['album', 'artist', 'durationInSeconds', 'genre', 'orderNumber'],
    album: ['artist', 'description', 'genre', 'name'],
    artist: ['description', 'name'],
    genre: ['genre'],
    user: ['email', 'firstName', 'lastName', 'password', 'userName', 'userType'],
  }
  const updateDbEntry = (itemId) => {
    const className = `${dataType}-${itemId}`;
    const textInputs = document.querySelectorAll(`.${className} input[type="text"]`);
    const values = Array.from(textInputs).map(input => input.value);
    const obj = {}
    headers[dataType].forEach((item, index) => {
      obj[item] = values[index];
    });
    const sendData = {
      data: obj,
      db: selectedDatabase.toLowerCase(),
      dataType: dataType,
      documentId: itemId,
    }
    Axios.post('http://localhost:5000/updateDbEntry', sendData).then((res) => {
      console.log(res);
    })
  }
  return (
    <>
    <h1>info from table {dataType} </h1>
    <table>
      <tbody>
      <tr>
        {headers[dataType].map((item) => {
          return (
          <th>
            {item}
          </th>
          )
        })}
      </tr>
      {data.map((item) => {
        return (
          <>
        <tr className={`${dataType}-${item._id}`}>
          {headers[dataType].map((attribute) => (
            <>
              <td>
                {item[attribute]}<br />
                <input
                  type='text'
                  defaultValue={item[attribute]}
                />
              </td>
            </>
          ))}
          <td><input type="submit" value={`update ${dataType}`} onClick={() => {updateDbEntry(item._id)}} /></td>
        </tr>
          </>
        )
      })}
      </tbody>
    </table>
    </>
  );
}


export default TestComponent;