import { useEffect, useState } from "react";
import styles from "../../components/live-support/liveSupportComponent.module.scss";
import MessageIcon from "../../assets/images/pages/home/hero-section/messageIcon.png";
import SupportServices from "./services/SupportService";
import closeIcon from "../../assets/images/pages/home/live-support/icon/CloseButton.svg";
import sendIcon from "../../assets/images/pages/home/live-support/icon/sendIcon.svg";
import plusIcon from "../../assets/images/pages/home/live-support/icon/plus.svg";
import docSend from "../../assets/images/pages/home/live-support/icon/doc.png";
import imgSendIcon from "../../assets/images/pages/home/live-support/icon/img.png";

interface Template {
  id: number;
  title: string;
  children?: Template[];
}
interface Message {
  id: number;
  message: string;
  isUser: boolean;
  timestamp: string;
}
const LiveSupportComponent = () => {
  const [isLiveSupport, setIsLiveSupport] = useState(false);
  const [chatBotTemplates, setChatBotTemplates] = useState<Template[]>([]);
  const [childTemplates, setChildTemplates] = useState<Template[]>([]);
  const [isChatSection, setIsChatSection] = useState(false);
  const [isLiveChat, setIsLiveChat] = useState(false);
  const token = localStorage.getItem("BscToken");
  const [inputMessage, setInputMessage] = useState("");

  const [isDropDown, setIsDropDown] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [preview, setPreview] = useState<{
    file: File | null;
    url: string | null;
    name: string | null;
  }>({ file: null, url: null, name: null });

  useEffect(() => {
    SupportServices.allChatbotTemplate().then((res) => {
      setChatBotTemplates(res.data.data);
    });
  }, []);

  const removePreview = () => {
    setPreview({ file: null, url: null, name: null });
  };
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    const userMessage: Message = {
      id: Date.now(),
      message: inputMessage,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    const adminResponse: Message = {
      id: Date.now() + 1,
      message: "Təəssüf ki, hal-hazırda xəttə operator yoxdur.",
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, adminResponse]);
  };
  const getChildTemplate = (id: number) => {
    SupportServices.childChatbotTemplate(id)
      .then((res) => {
        const children = res.data.data;
        setChildTemplates(children);

        if (children.length > 0) {
          // Add the child templates as bot messages
          const botMessages = children.map((child: Template) => ({
            id: Date.now() + Math.random(),
            message: child.title,
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          }));
          setMessages((prev) => [...prev, ...botMessages]);
        } else {
          // Show "Bağla" when no children
          const closeMessage: Message = {
            id: Date.now(),
            message: "Bağla",
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          };
          setMessages((prev) => [...prev, closeMessage]);
        }
      })
      .catch((error) => {
        console.error("Error fetching child templates:", error);
        // Show "Bağla" on error too
        const closeMessage: Message = {
          id: Date.now(),
          message: "Bağla",
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        setMessages((prev) => [...prev, closeMessage]);
      });
  };

  const handleTemplateSelect = (template: Template) => {
    // Clear previous child templates to prevent duplicates
    setChildTemplates([]);

    // Add user message (template title)
    const userMessage: Message = {
      id: Date.now(),
      message: template.title,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Check if template has local children first
    if (template.children && template.children.length > 0) {
      const botMessages = template.children.map((child) => ({
        id: Date.now() + Math.random(),
        message: child.title,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      }));
      setMessages((prev) => [...prev, ...botMessages]);
      setChildTemplates(template.children);
    } else {
      // If no local children, fetch them via API
      getChildTemplate(template.id);
    }
  };

  const handleCloseClick = () => {
    setMessages([]);
    setChildTemplates([]);
    setIsChatSection(false);
    setIsLiveChat(false);
  };

  // Update your message click handler to handle "Bağla" click
  const handleMessageClick = (msg: Message) => {
    if (!msg.isUser) {
      if (msg.message === "Bağla") {
        handleCloseClick();
      } else {
        const selectedTemplate = childTemplates.find(
          (t) => t.title === msg.message
        );
        if (selectedTemplate) {
          handleTemplateSelect(selectedTemplate);
        }
      }
    }
  };

  return (
    <div>
      <img
        onClick={() => setIsLiveSupport(!isLiveSupport)}
        src={MessageIcon}
        alt="Message Icon"
        className={styles.messageIcon}
      />
      {isLiveSupport && (
        <div className={styles.liveSupport}>
          <div className={styles.headerLiveSupport}>
            <p></p>
            <img
              className={styles.closeIcon}
              onClick={() => {
                setIsLiveSupport(false);
                setMessages([]);
                setIsLiveChat(false);
                setIsChatSection(false);
              }}
              src={closeIcon}
              alt="Close"
            />
          </div>
          <div className={styles.content}>
            {chatBotTemplates?.map((item, index) => {
              return (
                <div key={index}>
                  <button
                    className={styles.liveBotButton}
                    onClick={() => {
                      handleTemplateSelect(item);
                      setIsChatSection(true);
                    }}
                  >
                    {item.title}
                  </button>
                </div>
              );
            })}
            <button
              className={styles.liveChatButton}
              onClick={() => {
                setIsChatSection(true);
                setIsLiveChat(true);
                setMessages([]);
                if (token) {
                } else {
                }
              }}
            >
              Canlı dəstək
            </button>
          </div>

          {isChatSection && (
            <div className={styles.content}>
              <div className={styles.chat}>
                <div className={styles.messages}>
                  <span className={styles.timestamp}>14:00</span>
                  {messages?.map((msg, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        gap: 10,
                        justifyContent: msg.isUser ? "flex-end" : "flex-start",
                      }}
                    >
                      <div
                        className={`${styles.message} ${
                          msg.isUser ? styles.message : styles.botMessage
                        }`}
                        onClick={() => handleMessageClick(msg)}
                        style={{
                          cursor: !msg.isUser ? "pointer" : "default",
                          color:
                            msg.message === "Bağla" ? "#FF0000" : "inherit",
                        }}
                      >
                        {msg.message}
                      </div>
                    </div>
                  ))}
                </div>

                {preview.url || preview.file ? (
                  <div
                    className={
                      preview.file
                        ? styles.previewFileContainer
                        : styles.previewImageContainer
                    }
                  >
                    <div className={styles.previewContent}>
                      {preview.url ? (
                        <img
                          src={preview.url}
                          alt={preview.name || "Foto"}
                          style={{
                            maxWidth: "80px",
                            maxHeight: "80px",
                            borderRadius: "5px",
                            position: "relative",
                          }}
                        />
                      ) : preview.file ? (
                        <div className={styles.filePreview}>
                          <p>{preview.name || "Doc"}</p>
                        </div>
                      ) : null}
                      <p
                        onClick={removePreview}
                        className={styles.removePreviewBtn}
                      >
                        X
                      </p>
                    </div>
                  </div>
                ) : null}
                {isLiveChat && (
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
                          handleSendMessage();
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
                      onClick={handleSendMessage}
                      className={styles.sendButton}
                      src={sendIcon}
                      alt="Send"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LiveSupportComponent;
