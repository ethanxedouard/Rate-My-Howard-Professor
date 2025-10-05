import Logo from '/nbLogo.png'
import './App.css'

function App() {

  const onclick = async () => {
    let [tab] = await chrome.tabs.query({active: true, currentWindow: true})
    chrome.scripting.executeScript({
      target: { tabId: tab.id! },
      func: () => {
        alert('Hello from my extension!');
      }
    });
  }

  return (
    <>
      <div>
        <a href="https://thelookbook.vercel.app/" target="_blank">
          <img src={Logo} className="logo" alt="logo" />
        </a>
      </div>
      <h1>Rate My Howard Professor</h1>
      <div className="card">
        <button onClick={() => onclick()}>
          Say Hello
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
