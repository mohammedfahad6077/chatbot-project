import { useState } from 'react';
import LoadingSpinnerGIF from '../assets/loading-spinner.gif';
import { Chatbot } from 'supersimpledev';
import  dayjs from 'dayjs';
import './ChatInput.css';



export function ChatInput({chatMessages, setChatMessages}) {
  const [inputText, setInputText] = useState('');

  function saveInputText(event){
    setInputText(event.target.value);
  }

  async function sendMessage() {
    setInputText('');

    const newChatMessages = [
      ...chatMessages,{
        message : inputText,
        sender : 'user',
        id : crypto.randomUUID(),
        time : dayjs().valueOf()
      }
    ];

    setChatMessages([...newChatMessages,{
      message : <img className='loading-image'
      src={LoadingSpinnerGIF}/>,
      sender : 'robot',
      id : crypto.randomUUID()
    }]);

    const response = await Chatbot.getResponseAsync(inputText);
    setChatMessages([
      ...newChatMessages,{
        message : response,
        sender : 'robot',
        id : crypto.randomUUID(),
        time : dayjs().valueOf()
      }
    ]);

    //setInputText('');
  }

  function handleKeyDown(event) {
    if(event.key === 'Enter')
      sendMessage();
    else if(event.key === 'Escape')
      setInputText('');
  }

  function clearMessages() {
    setChatMessages([]);
  }


  return (
    <div className="chat-input-container">
      <input 
        className="chat-input"
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        value={inputText}
        onKeyDown={handleKeyDown}
        />
      <button
      className="send-button"
      onClick={sendMessage}>
          Send
      </button>
      <button 
      className="clear-button"
      onClick={clearMessages}>
        Clear
      </button>
    </div>
  );
}