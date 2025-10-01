import { useEffect, useRef, useState } from "react";
import styles from "../../components/live-support/liveSupportComponent.module.scss";
import MessageIcon from "../../assets/images/pages/home/hero-section/messageIcon.png";
import SupportServices from "./services/SupportService";
import closeIcon from "../../assets/images/pages/home/live-support/icon/CloseButton.svg";
import LiveChatForm from "./LiveChatForm";
import LiveChatSection from "./LiveChatSection";
import { getCookie, setCookie } from "../../api/utils/utils";
import { RootState } from "../../redux/store";
import { useSelector } from "react-redux";

interface Template {
  id: number;
  title: string;
  is_parent: boolean;
  is_file: number;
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
  is_file: number;
}

const LiveSupportComponent = () => {
  const [isLiveSupport, setIsLiveSupport] = useState(false);
  const [chatBotTemplates, setChatBotTemplates] = useState<Template[]>([]);
  const [childTemplates, setChildTemplates] = useState<Template[]>([]);
  const [isChatSection, setIsChatSection] = useState(false);
  const [isLiveChat, setIsLiveChat] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingTemplateId, setLoadingTemplateId] = useState<number | null>(
    null
  );
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  const translations = useSelector(
    (state: RootState) => state.translations?.data
  );
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    SupportServices.allChatbotTemplate().then((res) => {
      setChatBotTemplates(res.data.data);
    });
  }, [selectedLanguage]);

  const token = localStorage.getItem("BscToken");

  const getChildTemplate = (id: number) => {
    setLoadingTemplateId(id);
    SupportServices.childChatbotTemplate(id)
      .then((res) => {
        const children = res.data.data;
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

          // if (validChildren.length > 0) {
          //   const instructionMessage: Message = {
          //     id: validChildren.id,
          //     // message: translations?.please_choose,
          //     is_file: 0,
          //     isUser: false,
          //     timestamp: new Date().toLocaleTimeString([], {
          //       hour: "2-digit",
          //       minute: "2-digit",
          //     }),
          //   };

          //   const botMessages = validChildren.map((child: Template) => {
          //     if (child.title_link && child.link_title) {
          //       return {
          //         id: child.id,
          //         message: `${child.title} <a href="${child.title_link}" target="_blank" rel="noopener noreferrer">${child.link_title}</a>`,
          //         isUser: false,
          //         isParent: child.is_parent,
          //         hasChildren:
          //           child.is_parent ||
          //           (child.children && child.children.length > 0),
          //         templateId: child.id,
          //         isLink: true,
          //         timestamp: new Date().toLocaleTimeString([], {
          //           hour: "2-digit",
          //           minute: "2-digit",
          //         }),
          //       };
          //     } else {
          //       return {
          //         id: child.id,
          //         message: child.title,
          //         isUser: false,
          //         isParent: child.is_parent,
          //         hasChildren:
          //           child.is_parent ||
          //           (child.children && child.children.length > 0),
          //         templateId: child.id,
          //         timestamp: new Date().toLocaleTimeString([], {
          //           hour: "2-digit",
          //           minute: "2-digit",
          //         }),
          //       };
          //     }
          //   });

          //   setMessages((prev) => [
          //     ...prev,
          //     instructionMessage,
          //     ...botMessages,
          //   ]);
          // } else {
          //   const botMessages = children.map((child: Template) => {
          //     if (child.title_link && child.link_title) {
          //       return {
          //         id: child.id,
          //         message: `<p>${child.title}</p> <a href="${child.title_link}" rel="noopener noreferrer">${child.link_title}</a>`,
          //         isUser: false,
          //         isParent: child.is_parent,
          //         hasChildren:
          //           child.is_parent ||
          //           (child.children && child.children.length > 0),
          //         templateId: child.id,
          //         isLink: true,
          //         timestamp: new Date().toLocaleTimeString([], {
          //           hour: "2-digit",
          //           minute: "2-digit",
          //         }),
          //       };
          //     } else {
          //       return {
          //         id: Date.now() + Math.random(),
          //         message: child.title,
          //         isUser: false,
          //         isParent: child.is_parent,
          //         hasChildren:
          //           child.is_parent ||
          //           (child.children && child.children.length > 0),
          //         templateId: child.id,
          //         timestamp: new Date().toLocaleTimeString([], {
          //           hour: "2-digit",
          //           minute: "2-digit",
          //         }),
          //       };
          //     }
          //   });
          //   showFeedbackQuestion(botMessages[0]);
          // }

          // if (validChildren.length > 0) {
          //   const botMessages = validChildren.map((child: Template) => {
          //     if (child.title_link && child.link_title) {
          //       return {
          //         id: child.id,
          //         message: `${child.title} <a href="${child.title_link}" target="_blank" rel="noopener noreferrer">${child.link_title}</a>`,
          //         isUser: false,
          //         isParent: child.is_parent,
          //         hasChildren:
          //           child.is_parent ||
          //           (child.children && child.children.length > 0),
          //         templateId: child.id,
          //         isLink: true,
          //         timestamp: new Date().toLocaleTimeString([], {
          //           hour: "2-digit",
          //           minute: "2-digit",
          //         }),
          //       };
          //     } else {
          //       return {
          //         id: child.id,
          //         message: child.title,
          //         isUser: false,
          //         isParent: child.is_parent,
          //         hasChildren:
          //           child.is_parent ||
          //           (child.children && child.children.length > 0),
          //         templateId: child.id,
          //         timestamp: new Date().toLocaleTimeString([], {
          //           hour: "2-digit",
          //           minute: "2-digit",
          //         }),
          //       };
          //     }
          //   });

          //   // instructionMessage-i burda əlavə etmirik
          //   setMessages((prev) => [...prev, ...botMessages]);
          // }

          const botMessages = children.map((child: Template) => {
            const isLink = !!(child.title_link && child.link_title);
            return {
              id: child.id,
              message: isLink
                ? `${child.title} <a href="${child.title_link}" target="_blank" rel="noopener noreferrer">${child.link_title}</a>`
                : child.title,
              isUser: false,
              isParent: child.is_parent,
              hasChildren:
                child.is_parent ||
                (child.children && child.children.length > 0),
              templateId: child.id,
              isLink,
              timestamp: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            };
          });
          setMessages((prev) => [...prev, ...botMessages]);
        }
      })
      .catch((error) => {
        console.error("Error fetching child templates:", error);
        const errorMessage: Message = {
          id: Date.now(),
          message: translations?.error_occured,
          is_file: 0,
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
    // const feedbackMessage: Message = {
    //   id: Date.now(),
    //   message: translations?.was_it_usefully,
    //   is_file: 0,
    //   isUser: false,
    //   timestamp: new Date().toLocaleTimeString([], {
    //     hour: "2-digit",
    //     minute: "2-digit",
    //   }),
    // };

    const yesNoOptions: Message[] = [
      {
        id: Date.now() + 1,
        message: translations?.yess,
        is_file: 0,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
      {
        id: Date.now() + 2,
        message: translations?.nope,
        is_file: 0,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
      {
        id: Date.now() + 3,
        message: translations?.end_chat,
        is_file: 0,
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
      // feedbackMessage,
      ...yesNoOptions,
    ]);
  };

  const handleTemplateSelect = (template: Template) => {
    const userMessage: Message = {
      id: template.id,
      message: template.title,
      is_file: template.is_file,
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

  // const handleMessageClick = (msg: Message) => {
  //   if (!msg.isUser && !msg.isContent) {
  //     if (msg.message === translations?.yess) {
  //       const feedbackResponse: Message = {
  //         id: msg.id,
  //         message: translations?.yes_helped,
  //         is_file: 0,
  //         isUser: false,
  //         timestamp: new Date().toLocaleTimeString([], {
  //           hour: "2-digit",
  //           minute: "2-digit",
  //         }),
  //       };
  //       setMessages((prev) => [...prev, feedbackResponse]);
  //       setTimeout(handleCloseClick, 3000);
  //     } else if (msg.message === translations?.nope) {
  //       const feedbackResponse: Message = {
  //         id: msg.id,
  //         message: translations?.no_not_helped,
  //         isUser: false,
  //         is_file: 0,
  //         timestamp: new Date().toLocaleTimeString([], {
  //           hour: "2-digit",
  //           minute: "2-digit",
  //         }),
  //       };
  //       setMessages((prev) => [...prev, feedbackResponse]);
  //       setTimeout(handleCloseClick, 3000);
  //     } else if (msg.message === translations?.end_chat) {
  //       handleCloseClick();
  //     } else {
  //       const selectedTemplate = childTemplates.find(
  //         (t) => t.title === msg.message || t.id === msg.templateId
  //       );
  //       if (selectedTemplate) {
  //         handleTemplateSelect(selectedTemplate);
  //       } else if (msg.templateId) {
  //         getChildTemplate(msg.templateId);
  //         const userMessage: Message = {
  //           id: msg.templateId,
  //           message: msg.message,
  //           is_file: msg.is_file,
  //           isUser: true,
  //           timestamp: new Date().toLocaleTimeString([], {
  //             hour: "2-digit",
  //             minute: "2-digit",
  //           }),
  //         };
  //         setMessages((prev) => [...prev, userMessage]);
  //       }
  //     }
  //   }
  // };

  const handleMessageClick = (msg: Message) => {
    if (!msg.isUser && !msg.isContent) {
      if (msg.message === translations?.yess) {
        const feedbackResponse: Message = {
          id: msg.id,
          message: translations?.yes_helped,
          is_file: 0,
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        setMessages((prev) => [...prev, feedbackResponse]);
        setTimeout(handleCloseClick, 3000);
      } else if (msg.message === translations?.nope) {
        const feedbackResponse: Message = {
          id: msg.id,
          message: translations?.no_not_helped,
          isUser: false,
          is_file: 0,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        setMessages((prev) => [...prev, feedbackResponse]);
        setTimeout(handleCloseClick, 3000);
      } else if (msg.message === translations?.end_chat) {
        handleCloseClick();
      } else {
        const selectedTemplate = childTemplates.find(
          (t) => t.title === msg.message || t.id === msg.templateId
        );
        if (selectedTemplate) {
          handleTemplateSelect(selectedTemplate); // ✅ userMessage əlavə olunur burada
        } else if (msg.templateId) {
          getChildTemplate(msg.templateId); // ❌ userMessage əlavə etməyə ehtiyac yoxdur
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
                setIsLiveChat(false);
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
                      setIsLiveChat(false);
                    }}
                  >
                    {item.title}
                  </button>
                </div>
              );
            })}
            <button
              disabled={isLiveChat}
              className={styles.liveChatButton}
              onClick={() => {
                const check = getCookie("bsc-guest-chat-id");
                const guest_token = getCookie("bsc-guest-token-chat");
                if (token) {
                  SupportServices.registerUserForChat().then((res) => {
                    setCookie("bsc-guest-chat-id", res.data.chat_id);
                    setIsLiveChat(true);
                    setMessages([]);
                  });
                }
                if (check || guest_token) {
                  setMessages([]);
                  setIsLiveChat(true);
                  setIsChatSection(true);
                  setLoggedIn(false);
                } else {
                  setIsChatSection(true);
                  setLoggedIn(true);
                  setMessages([]);
                }
              }}
            >
              {translations?.live_chat}
            </button>
          </div>
          {isChatSection && loggedIn && !token && (
            <LiveChatForm
              setLoggedIn={setLoggedIn}
              setIsLiveChat={setIsLiveChat}
            />
          )}

          {isChatSection && (
            <div className={styles.content}>
              <div className={styles.chat}>
                <div className={styles.messages}>
                  {/* {messages?.map((msg, idx) => {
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
                                msg.message === translations?.yess ||
                                msg.message === translations?.nope ||
                                msg.message === translations?.end_chat)
                            ) {
                              handleMessageClick(msg);
                            }
                          }}
                          style={{
                            cursor:
                              (!msg.isUser &&
                                msg.hasChildren &&
                                !msg.isContent) ||
                              msg.message === translations?.yess ||
                              msg.message === translations?.nope ||
                              msg.message === translations?.end_chat
                                ? "pointer"
                                : "default",
                            color:
                              msg.message === translations?.yess ||
                              msg.message === translations?.nope ||
                              msg.message === translations?.end_chat
                                ? "#007BFF"
                                : "inherit",
                            fontWeight:
                              // msg.message === translations?.please_choose ||
                              msg.message === translations?.was_it_usefully
                                ? "bold"
                                : "normal",
                            fontStyle: msg.isContent ? "italic" : "normal",
                            textAlign: msg.isContent ? "left" : "inherit",
                          }}
                        >
                          {Number(msg.is_file) === 1 ? (
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "flex-end",
                              }}
                            >
                              <div>
                                <div className={styles.previewContent}>
                                  {msg.message.match(
                                    /\.(jpeg|jpg|gif|png|webp)$/
                                  ) ? (
                                    <img
                                      src={msg.message}
                                      alt="preview"
                                      style={{
                                        maxWidth: "80px",
                                        borderRadius: "5px",
                                      }}
                                    />
                                  ) : (
                                    <a
                                      href={msg.message}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={styles.filePreviewLink}
                                    >
                                      {msg.message.split("/").pop()}{" "}
                                    </a>
                                  )}
                                </div>
                              </div>
                            </div>
                          ) : msg.isLink ? (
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
                  })} */}

                  {messages?.map((msg, idx) => {
                    // Bu mesajlar görünməyəcək
                    if (
                      msg.message === translations?.yess ||
                      msg.message === translations?.nope ||
                      msg.message === translations?.end_chat
                    ) {
                      return null;
                    }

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
                            if (!msg.isUser && msg.hasChildren) {
                              handleMessageClick(msg);
                            }
                          }}
                          style={{
                            cursor:
                              !msg.isUser && msg.hasChildren && !msg.isContent
                                ? "pointer"
                                : "default",
                            fontWeight:
                              msg.message === translations?.was_it_usefully
                                ? "bold"
                                : "normal",
                            fontStyle: msg.isContent ? "italic" : "normal",
                            textAlign: msg.isContent ? "left" : "inherit",
                          }}
                        >
                          {Number(msg.is_file) === 1 ? (
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "flex-end",
                              }}
                            >
                              <div>
                                <div className={styles.previewContent}>
                                  {msg.message.match(
                                    /\.(jpeg|jpg|gif|png|webp)$/
                                  ) ? (
                                    <img
                                      src={msg.message}
                                      alt="preview"
                                      style={{
                                        maxWidth: "80px",
                                        borderRadius: "5px",
                                      }}
                                    />
                                  ) : (
                                    <a
                                      href={msg.message}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={styles.filePreviewLink}
                                    >
                                      {msg.message.split("/").pop()}
                                    </a>
                                  )}
                                </div>
                              </div>
                            </div>
                          ) : msg.isLink ? (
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
              </div>
            </div>
          )}
          {isLiveChat && <LiveChatSection setMessages={setMessages} />}
        </div>
      )}
    </div>
  );
};

export default LiveSupportComponent;
