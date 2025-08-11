import React, { useEffect, useRef, useState } from "react";
import styles from "../../components/live-support/liveSupportComponent.module.scss";
import MessageIcon from "../../assets/images/pages/home/hero-section/messageIcon.png";
import closeIcon from "../../assets/images/pages/home/live-support/icon/CloseButton.svg";
import backIcon from "../../assets/images/pages/home/live-support/icon/backButton.svg";
import sendIcon from "../../assets/images/pages/home/live-support/icon/sendIcon.svg";
import plusIcon from "../../assets/images/pages/home/live-support/icon/plus.svg";
import imgIcon from "../../assets/images/pages/home/live-support/icon/userimg.png";
import imgSendIcon from "../../assets/images/pages/home/live-support/icon/img.png";
import docSend from "../../assets/images/pages/home/live-support/icon/doc.png";
import PhoneInputComponent from "../input-phone-component/PhoneInputComponent";
import InputComponent from "../input/InputComponent";
import SupportServices from "./services/SupportService";

interface Message {
  id: number;
  message: string;
  isUser: boolean;
  timestamp: string;
}

interface Message {
  id: number;
  message: string;
  isUser: boolean;
  timestamp: string;
}

interface Template {
  id: number;
  title: string;
  children?: Template[];
}
const LiveSupportComponent: React.FC = () => {
  const token = localStorage.getItem("BscToken");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const [isLiveSupport, setIsLiveSupport] = useState(false);
  const [isLiveChatActive, setIsLiveChatActive] = useState(false);
  const [isLiveChat, setIsLiveChat] = useState(false);
  const [isMessage, setIsMessage] = useState(true);
  const [isDropDown, setIsDropDown] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [chatBotTemplates, setChatBotTemplates] = useState<Template[]>([]);
  const [currentChildTemplates, setCurrentChildTemplates] = useState<
    Template[]
  >([]);
  const [preview, setPreview] = useState<{
    file: File | null;
    url: string | null;
    name: string | null;
  }>({ file: null, url: null, name: null });
  const [messages, setMessages] = useState<Message[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    countryCode: "+994",
  });

  useEffect(() => {
    SupportServices.allChatbotTemplate().then((res) => {
      setChatBotTemplates(res.data.data);
    });
  }, []);

  const handleTemplateClick = (template: Template) => {
    // Add user message with the template title
    setMessages((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        message: template.title,
        isUser: true,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);

    // Check if template has children
    if (template.children && template.children.length > 0) {
      // Show child templates as admin response
      setCurrentChildTemplates(template.children);

      // Add admin message with child templates
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            message: "Bağla", // Default "Close" option
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ]);
      }, 1000);
    } else {
      // If no children, just show "Close" option
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            message: "Bağla",
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ]);
      }, 1000);
    }
  };

  const handleAdminTemplateClick = (template: Template) => {
    // Add user message with the selected child template
    setMessages((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        message: template.title,
        isUser: true,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);

    // Clear child templates after selection
    setCurrentChildTemplates([]);

    // If this template has children, show them
    if (template.children && template.children.length > 0) {
      setTimeout(() => {
        setCurrentChildTemplates(template.children || []);
      }, 1000);
    } else {
      // If no more children, show default response
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            message: "Təəssüf ki, hal-hazırda xəttə operator yoxdur.",
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ]);
      }, 1000);
    }
  };
  const handleSendMessage = () => {
    if (inputMessage.trim() || preview.file) {
      let messageContent = "";
      if (preview.file && preview.url) {
        messageContent += `<a href="${
          preview.url ? preview.url : preview.file
        }" download="${
          preview.name
        }" style="text-decoration: none; color: #007bff;">
                <img style="max-width: 100%; height: auto; border-radius: 8px;" src="${
                  preview.url ? preview.url : preview.file
                }" alt="Send foto" />
                <p style="text-align: center; margin-top: 5px;">{preview.name}</p>
               <p style="text-align: center; margin-top: 5px;">Yüklə</p>
           </a>`;
      }

      if (inputMessage.trim()) {
        messageContent += `<p style="margin-top: 10px;">${inputMessage}</p>`;
      }

      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: prevMessages.length + 1,
          message: messageContent,
          isUser: true,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);

      setInputMessage("");
      setPreview({ file: null, url: null, name: null });

      setIsMessage(true);
      setTimeout(() => {
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            id: prevMessages.length + 1,
            message: `Təəssüf ki, hal-hazırda xəttə operator yoxdur.`,
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ]);
        setIsMessage(false);
      }, 3000);
    }
  };

  const FormSubmit = async () => {
    setIsLiveChat(true);
    setIsLiveChatActive(false);
    setTimeout(() => {
      setIsMessage(false);
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: prevMessages.length + 1,
          message: `${formData.name}, Zəhmət olmasa gözləyin. Sizi operatora bağlayırıq.`,
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }, 2000);
  };

  // Scroll to the latest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  // Remove preview
  const removePreview = () => {
    setPreview({ file: null, url: null, name: null });
  };

  return (
    <>
      <img
        onClick={() => setIsLiveSupport(!isLiveSupport)}
        src={MessageIcon}
        alt="Message Icon"
        className={styles.messageIcon}
      />

      {isLiveSupport && (
        <div className={styles.liveSupport}>
          <div className={styles.headerLiveSupport}>
            {isLiveChatActive || isLiveChat ? (
              <img
                onClick={() => {
                  if (isLiveChat) {
                    setIsLiveChat(!isLiveChat);
                  } else {
                    setIsLiveChatActive(!isLiveChatActive);
                    setMessages([]);
                    setIsMessage(true);
                  }
                }}
                className={styles.backIcon}
                src={backIcon}
                alt="Back"
              />
            ) : (
              <p></p>
            )}
            <img
              className={styles.closeIcon}
              onClick={() => {
                setIsLiveSupport(false);
                setIsLiveChatActive(false);
                setMessages([]);
                setIsLiveChat(false);
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  countryCode: "+994",
                });
                setIsMessage(true);
              }}
              src={closeIcon}
              alt="Close"
            />
          </div>

          {isLiveChatActive && (
            <>
              <h2 className={styles.liveSupportTitle}>Canlı dəstək</h2>
              <h3 className={styles.liveSupportUserName}>Nərmin Əliyeva</h3>
              <p className={styles.liveSupportText}>
                Xoş gəlmisiniz! Söhbətə başlamaq üçün zəhmət olmasa formu
                doldurun!
              </p>
            </>
          )}
          <div className={styles.content}>
            {!isLiveChat &&
              !isLiveChatActive &&
              chatBotTemplates?.map((item) => {
                return (
                  <>
                    <button className={styles.liveBotButton}>
                      {item.title}
                    </button>
                  </>
                );
              })}
            {!isLiveChat && !isLiveChatActive && (
              <div className={styles.templateSelection}>
                {chatBotTemplates.map((template) => (
                  <button
                    key={template.id}
                    className={styles.templateButton}
                    onClick={() => {
                      handleTemplateClick(template);
                      setIsLiveChat(true);
                    }}
                  >
                    {template.title}
                  </button>
                ))}
                <button
                  className={styles.liveChatButton}
                  onClick={() => {
                    if (token) {
                      setIsLiveChat(true);
                    } else {
                      setIsLiveChatActive(true);
                    }
                  }}
                >
                  Canlı dəstək
                </button>
              </div>
            )}
          </div>

          {isLiveChatActive && (
            <form onSubmit={handleSubmit} className={styles.supportForm}>
              <InputComponent
                label="E-poçt"
                type="email"
                name="email"
                placeholder=""
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
              <InputComponent
                label="Ad"
                type="text"
                name="name"
                placeholder=""
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
              <PhoneInputComponent
                label="Nömrə"
                id="phone"
                name="phone"
                placeholder=""
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                selectedCode={formData.countryCode}
                onCodeChange={(e) =>
                  setFormData({ ...formData, countryCode: e.target.value })
                }
              />
              <button
                onClick={FormSubmit}
                type="submit"
                className={styles.startChatBtn}
              >
                Çata başlayın
              </button>
            </form>
          )}
          {isLiveChat && (
            <div className={styles.content}>
              <div className={styles.chat}>
                <div className={styles.messages}>
                  <span className={styles.timestamp}>14:00</span>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      style={{
                        display: "flex",
                        gap: 10,
                        justifyContent: msg.isUser ? "flex-end" : "flex-start",
                      }}
                    >
                      {!msg.isUser && (
                        <img
                          style={{ width: 35, height: 35 }}
                          src={imgIcon}
                          alt="User"
                        />
                      )}
                      <div
                        className={`${styles.message} ${
                          msg.isUser ? styles.message : styles.botMessage
                        }`}
                        dangerouslySetInnerHTML={{ __html: msg.message }}
                      />
                    </div>
                  ))}

                  {/* Show child templates as clickable options */}
                  {currentChildTemplates.length > 0 && (
                    <div className={styles.templateOptions}>
                      {currentChildTemplates.map((template) => (
                        <button
                          key={template.id}
                          className={styles.templateButton}
                          onClick={() => handleAdminTemplateClick(template)}
                        >
                          {template.title}
                        </button>
                      ))}
                    </div>
                  )}

                  {isMessage ? <div>Yazir...</div> : null}
                  <div ref={messagesEndRef} />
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
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default LiveSupportComponent;
