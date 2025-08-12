import { useEffect, useRef, useState } from "react";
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
  is_parent: boolean;
  title_link?: string | null;
  link_title?: string | null;
  children?: Template[];
  content?: string;
}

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
  const [loadingTemplateId, setLoadingTemplateId] = useState<number | null>(
    null
  );
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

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
    setLoadingTemplateId(id);
    SupportServices.childChatbotTemplate(id)
      .then((res) => {
        const children = res.data.data;
        console.log("eheheheheh");

        setChildTemplates(
          children.map((child: any) => ({
            id: child.id,
            title: child.title,
            is_parent: child.is_parent,
            title_link: child.title_link,
            link_title: child.link_title,
            children: child.children,
            content: child.content,
          }))
        );

        if (children.length > 0) {
          const validChildren = children.filter(
            (child: any) => child.is_parent || child.children?.length
          );

          if (validChildren.length > 0) {
            const instructionMessage: Message = {
              id: validChildren.id,
              message: "Zəhmət olmasa seçiminizi edin:",
              isUser: false,
              timestamp: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            };

            const botMessages = validChildren.map((child: Template) => {
              if (child.title_link && child.link_title) {
                return {
                  id: child.id,
                  message: `${child.title} <a href="${child.title_link}" target="_blank" rel="noopener noreferrer">${child.link_title}</a>`,
                  isUser: false,
                  isParent: child.is_parent,
                  hasChildren:
                    child.is_parent ||
                    (child.children && child.children.length > 0),
                  templateId: child.id,
                  isLink: true,
                  timestamp: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
                };
              } else {
                return {
                  id: child.id,
                  message: child.title,
                  isUser: false,
                  isParent: child.is_parent,
                  hasChildren:
                    child.is_parent ||
                    (child.children && child.children.length > 0),
                  templateId: child.id,
                  timestamp: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
                };
              }
            });

            setMessages((prev) => [
              ...prev,
              instructionMessage,
              ...botMessages,
            ]);
          } else {
            const botMessages = children.map((child: Template) => {
              if (child.title_link && child.link_title) {
                return {
                  id: child.id,
                  message: `<p>${child.title}</p> <a href="${child.title_link}" rel="noopener noreferrer">${child.link_title}</a>`,
                  isUser: false,
                  isParent: child.is_parent,
                  hasChildren:
                    child.is_parent ||
                    (child.children && child.children.length > 0),
                  templateId: child.id,
                  isLink: true,
                  timestamp: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
                };
              } else {
                return {
                  id: Date.now() + Math.random(),
                  message: child.title,
                  isUser: false,
                  isParent: child.is_parent,
                  hasChildren:
                    child.is_parent ||
                    (child.children && child.children.length > 0),
                  templateId: child.id,
                  timestamp: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
                };
              }
            });
            showFeedbackQuestion(botMessages[0]);
          }
        }
      })
      .catch((error) => {
        console.error("Error fetching child templates:", error);
        const errorMessage: Message = {
          id: Date.now(),
          message: "Xəta baş verdi, zəhmət olmasa yenidən cəhd edin.",
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        setMessages((prev) => [...prev, errorMessage]);
      })
      .finally(() => {
        setLoadingTemplateId(null);
      });
  };

  const showFeedbackQuestion = (botMessages: Message) => {
    const feedbackMessage: Message = {
      id: Date.now(),
      message: "Bu faydalı idi?",
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const yesNoOptions: Message[] = [
      {
        id: Date.now() + 1,
        message: "Bəli",
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
      {
        id: Date.now() + 2,
        message: "Xeyr",
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
      {
        id: Date.now() + 3,
        message: "Söhbəti bitir",
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ];
    setMessages((prev) => [
      ...prev,
      botMessages,
      feedbackMessage,
      ...yesNoOptions,
    ]);
  };

  const handleTemplateSelect = (template: Template) => {
    const userMessage: Message = {
      id: template.id,
      message: template.title,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, userMessage]);
    if (template.is_parent) {
      setChildTemplates([]);
      getChildTemplate(template.id);
    }
  };

  const handleCloseClick = () => {
    setMessages([]);
    setChildTemplates([]);
    setIsChatSection(false);
    setIsLiveChat(false);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleMessageClick = (msg: Message) => {
    if (!msg.isUser && !msg.isContent) {
      if (msg.message === "Bəli") {
        const feedbackResponse: Message = {
          id: msg.id,
          message:
            "Təşəkkür edirik! Əlavə sualınız yaranarsa əlaqə saxlamaqdan çəkinməyin.",
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        setMessages((prev) => [...prev, feedbackResponse]);
        setTimeout(handleCloseClick, 3000);
      } else if (msg.message === "Xeyr") {
        const feedbackResponse: Message = {
          id: msg.id,
          message:
            "Təşəkkür edirik! Canlı dəstəkdən istifadə edərək daha ətraflı məlumat ala və ya bizimlə bir başa əlaqəyə keçə bilərsiniz.",
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        setMessages((prev) => [...prev, feedbackResponse]);
        setTimeout(handleCloseClick, 3000);
      } else if (msg.message === "Söhbəti bitir") {
        handleCloseClick();
      } else {
        const selectedTemplate = childTemplates.find(
          (t) => t.title === msg.message || t.id === msg.templateId
        );
        if (selectedTemplate) {
          handleTemplateSelect(selectedTemplate);
        } else if (msg.templateId) {
          getChildTemplate(msg.templateId);
          const userMessage: Message = {
            id: msg.templateId,
            message: msg.message,
            isUser: true,
            timestamp: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          };
          setMessages((prev) => [...prev, userMessage]);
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
                  {messages?.map((msg, idx) => {
                    return msg.templateId === loadingTemplateId ? (
                      <div className={styles.message}>....</div>
                    ) : (
                      <div
                        key={idx}
                        style={{
                          display: "flex",
                          gap: 10,
                          justifyContent: msg.isUser
                            ? "flex-end"
                            : "flex-start",
                        }}
                      >
                        <div
                          className={`${styles.message} ${
                            msg.isUser
                              ? styles.message
                              : msg.isContent
                              ? styles.contentMessage
                              : styles.botMessage
                          }`}
                          onClick={() => {
                            if (
                              !msg.isUser &&
                              (msg.hasChildren ||
                                msg.message === "Bəli" ||
                                msg.message === "Xeyr" ||
                                msg.message === "Söhbəti bitir")
                            ) {
                              handleMessageClick(msg);
                            }
                          }}
                          style={{
                            cursor:
                              (!msg.isUser &&
                                msg.hasChildren &&
                                !msg.isContent) ||
                              msg.message === "Bəli" ||
                              msg.message === "Xeyr" ||
                              msg.message === "Söhbəti bitir"
                                ? "pointer"
                                : "default",
                            color:
                              msg.message === "Bəli" ||
                              msg.message === "Xeyr" ||
                              msg.message === "Söhbəti bitir"
                                ? "#007BFF"
                                : "inherit",
                            fontWeight:
                              msg.message ===
                                "Zəhmət olmasa seçiminizi edin:" ||
                              msg.message === "Bu faydalı idi?"
                                ? "bold"
                                : "normal",
                            fontStyle: msg.isContent ? "italic" : "normal",
                            textAlign: msg.isContent ? "left" : "inherit",
                          }}
                        >
                          {msg.isLink ? (
                            <div
                              dangerouslySetInnerHTML={{ __html: msg.message }}
                            />
                          ) : (
                            msg.message
                          )}
                        </div>
                        <div ref={messagesEndRef} />
                      </div>
                    );
                  })}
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
