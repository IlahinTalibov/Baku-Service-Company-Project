import React, { useState, Dispatch, SetStateAction, useEffect } from "react";
import styles from "../../components/live-support/liveSupportComponent.module.scss";
import sendIcon from "../../assets/images/pages/home/live-support/icon/sendIcon.svg";
import plusIcon from "../../assets/images/pages/home/live-support/icon/plus.svg";
import docSend from "../../assets/images/pages/home/live-support/icon/doc.png";
import imgSendIcon from "../../assets/images/pages/home/live-support/icon/img.png";
import Pusher from "pusher-js";
import { getCookie } from "../../api/utils/utils";
import SupportServices from "./services/SupportService";

interface Message {
  id: number;
  message: string;
  isUser: boolean;
  timestamp: string;
  isParent?: boolean;
  templateId?: number;
  hasChildren?: boolean;
  isContent?: boolean;
  isLink?: boolean;
}

interface Props {
  setPreview: (value: {
    file: File | null;
    url: string | null;
    name: string | null;
  }) => void;
  setMessages: Dispatch<SetStateAction<Message[]>>;
}

const LiveChatSection = ({ setPreview, setMessages }: Props) => {
  const [isDropDown, setIsDropDown] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const id = getCookie("bsc-guest-chat-id");

  useEffect(() => {
    if (!id) return;
    Pusher.logToConsole = true;
    const pusher = new Pusher("66fa74a20735682f38a2", {
      cluster: "ap2",
      forceTLS: true,
      authEndpoint: "/pusher/auth",
    });

    const channel = pusher.subscribe("chat-channel");

    pusher.connection.bind("state_change", (states: any) => {
      console.log("Pusher connection state:", states);
    });

    channel.bind("pusher:subscription_succeeded", () => {
      console.log("Successfully subscribed to channel!");
    });
    const eventName = `user-${id}`;
    console.log("Binding to event:", eventName);

    const handler = (data: any) => {
      const parsedData = typeof data === "string" ? JSON.parse(data) : data;
      const newMessage = {
        content: parsedData.content,
        is_file: parsedData.is_file,
        sender_type: parsedData.sender_type,
        hour: parsedData.hour,
        date: parsedData.date,
      };
      addMessageInstantly(newMessage);
    };

    channel.bind(eventName, handler);

    return () => {
      channel.unbind(eventName, handler);
      channel.unsubscribe();
      pusher.disconnect();
    };
  }, [id]);

  const addMessageInstantly = (message: any) => {
    const userMessage: Message = {
      id: Number(id),
      message: message.content,
      isUser: message.sender_type === "user" ? true : false,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, userMessage]);
  };

  const sendMessage = (isFile: number, messageContent: string | File) => {
    if (
      !messageContent ||
      (!isFile && (messageContent as string).trim() === "")
    )
      return;

    let payload: any;
    if (isFile) {
      payload = new FormData();
      payload.append("is_file", "1");
      payload.append("content", messageContent as File);
    } else {
      payload = { is_file: 0, content: messageContent };
    }

    SupportServices.sendMessage(Number(id), payload)
      .catch((err) => console.error(err))
      .finally(() => {
        if (!isFile) setInputMessage("");
      });
  };

  return (
    <div className={styles.inputArea}>
      {isDropDown && (
        <div className={styles.dropDown}>
          <div className={styles.dropDownContent}>
            <label
              htmlFor="image-upload"
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <img src={docSend} alt="Şəkil göndərin" />
              <p>Şəkil göndərin</p>
            </label>
            <input
              id="image-upload"
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => {
                setIsDropDown(false);
                if (e.target.files && e.target.files[0]) {
                  const file = e.target.files[0];
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    setPreview({
                      file,
                      url: event.target?.result as string,
                      name: file.name,
                    });
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
          </div>

          <div className={styles.dropDownContent}>
            <label
              htmlFor="file-upload"
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <img src={imgSendIcon} alt="Fayl göndərin" />
              <p>Fayl göndərin</p>
            </label>
            <input
              id="file-upload"
              type="file"
              style={{ display: "none" }}
              onChange={(e) => {
                setIsDropDown(false);
                if (e.target.files && e.target.files[0]) {
                  const file = e.target.files[0];
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    setPreview({
                      file,
                      url: event.target?.result as string,
                      name: file.name,
                    });
                    // Burada faylı göndəririk
                    sendMessage(1, file);
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
          </div>
        </div>
      )}
      <textarea
        value={inputMessage}
        onChange={(e) => setInputMessage(e.target.value)}
        placeholder="Mesajınızı yazın..."
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            // handleSendMessage();
          }
        }}
        className={styles.liveChatInput}
      />
      <img
        onClick={() => setIsDropDown(!isDropDown)}
        className={styles.sendButton}
        src={plusIcon}
        alt="Attach"
      />
      <img
        onClick={(e) => {
          sendMessage(0, inputMessage);
          e.preventDefault();
        }}
        className={styles.sendButton}
        src={sendIcon}
        alt="Send"
      />
    </div>
  );
};

export default LiveChatSection;
