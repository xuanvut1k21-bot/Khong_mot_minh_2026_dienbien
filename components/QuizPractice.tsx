"use client";

import { useEffect, useRef, useState } from "react";

type Question = { text: string; options: [string,string,string]; correct: number };

const basic:Question[] = [
  {text:"Có người lạ yêu cầu mã OTP, bạn nên làm gì?",options:["Cung cấp cho họ","Không cung cấp và xác minh","Đăng mã vào nhóm"],correct:1},
  {text:"Khi nhận một đường link lạ hứa nhận quà, bạn nên?",options:["Mở và nhập mật khẩu","Chuyển tiếp cho mọi người","Kiểm tra nguồn, không nhập thông tin nhạy cảm"],correct:2},
  {text:"Ai có thể hỗ trợ học sinh khi gặp nguy cơ trực tuyến?",options:["Người lớn đáng tin cậy","Chỉ tài khoản ẩn danh","Không ai"],correct:0},
  {text:"Trước khi đăng ảnh người khác, bạn nên?",options:["Xin phép và cân nhắc riêng tư","Đăng ngay","Gắn thẻ càng nhiều càng tốt"],correct:0},
  {text:"Khi bạn nhận thấy tin tức đáng ngờ, việc nên làm là?",options:["Chia sẻ tức thì","Kiểm chứng nguồn","Sửa tiêu đề để câu tương tác"],correct:1},
  {text:"Bạn nên làm gì khi bị bắt nạt trong nhóm chat?",options:["Đáp trả bằng lời xúc phạm","Chia sẻ khắp mạng","Báo cáo và tìm người hỗ trợ"],correct:2},
  {text:"Mật khẩu cá nhân nên được xử lý thế nào?",options:["Chia sẻ với người lạ","Giữ bí mật và dùng bảo mật phù hợp","Đặt giống tên tài khoản"],correct:1},
  {text:"Người quen qua mạng yêu cầu gửi địa chỉ nhà, bạn nên?",options:["Không chia sẻ thông tin riêng tư","Gửi ngay","Đăng địa chỉ công khai"],correct:0},
  {text:"Khi bị đăng nhập tài khoản bất thường, bạn nên?",options:["Bỏ qua","Đổi mật khẩu, kiểm tra bảo mật","Đưa mã xác minh cho người gọi"],correct:1},
  {text:"Hình ảnh gây tổn thương người khác có nên chia sẻ tiếp?",options:["Có","Chia sẻ trong nhóm kín","Không lan truyền"],correct:2},
  {text:"Bạn bè kể bị đe dọa trên mạng, bạn nên?",options:["Lắng nghe và giúp tìm hỗ trợ","Chê cười","Ép kể công khai"],correct:0},
  {text:"Xác thực nhiều yếu tố giúp?",options:["Tăng khả năng bảo vệ tài khoản","Làm lộ OTP","Không có tác dụng"],correct:0},
  {text:"Một tài khoản tự nhận là giáo viên hỏi mật khẩu, bạn nên?",options:["Đưa ngay","Từ chối và xác minh qua kênh chính thức","Đổi ảnh đại diện"],correct:1},
  {text:"Khi gặp thông tin sai về người khác, bạn nên?",options:["Tiếp tay lan truyền","Bình luận chế giễu","Không chia sẻ và báo cáo phù hợp"],correct:2},
  {text:"Kết nối an toàn trên mạng là?",options:["Tôn trọng ranh giới và quyền riêng tư","Buộc người khác trả lời","Chia sẻ hết thông tin cá nhân"],correct:0}
];
const advanced:Question[] = [
  {text:"Đoạn ghi âm giống giọng người thân yêu cầu chuyển tiền: bước phù hợp nhất?",options:["Chuyển ngay","Xác minh qua kênh khác đã biết","Đăng công khai"],correct:1},
  {text:"Tài khoản giả danh cơ quan yêu cầu OTP, bạn nên?",options:["Không cung cấp và xác minh chính thức","Gửi mã","Đưa thêm mật khẩu"],correct:0},
  {text:"Một ảnh được tạo bởi AI có vẻ đáng tin cậy: nên?",options:["Tin ngay","Chia sẻ vì hình rõ","Kiểm chứng nguồn và ngữ cảnh"],correct:2},
  {text:"Có người gửi hình ảnh riêng tư nhạy cảm của trẻ em, bạn nên?",options:["Không lưu/phát tán, báo kênh có thẩm quyền","Lưu về máy","Chia sẻ vào nhóm"],correct:0},
  {text:"Một trang đăng nhập có địa chỉ khác trang chính thức: nên?",options:["Nhập mật khẩu thử","Không nhập, truy cập trang chính thức","Chuyển cho bạn bè"],correct:1},
  {text:"Trong lớp học trực tuyến, quản trị viên cần?",options:["Đăng mật khẩu lớp công khai","Cho người lạ quyền quản trị","Giới hạn truy cập và bảo vệ dữ liệu"],correct:2},
  {text:"Tin nhắn yêu cầu cung cấp danh sách học sinh, nên?",options:["Kiểm tra thẩm quyền và mục đích hợp lệ","Gửi ngay","Đăng công khai"],correct:0},
  {text:"Đường link rút gọn không rõ đích, nên?",options:["Bấm ngay","Xác minh nguồn trước","Chuyển tiếp"],correct:1},
  {text:"Tài khoản liên tục đăng nhập trái phép, nên?",options:["Bỏ mặc","Cung cấp mật khẩu cho người lạ","Bảo vệ tài khoản và liên hệ kênh chính thức"],correct:2},
  {text:"Bạn bị gắn tên vào bài đăng sai sự thật: nên?",options:["Lưu thông tin tham chiếu an toàn và báo cáo","Đe dọa người đăng","Đăng thông tin riêng tư của họ"],correct:0},
  {text:"Dùng máy tính công cộng, cần?",options:["Lưu mật khẩu","Đăng xuất và không lưu thông tin","Giữ tài khoản luôn đăng nhập"],correct:1},
  {text:"Cán bộ cần sử dụng ảnh học sinh trong truyền thông: nên?",options:["Đăng ngay","Đưa kèm địa chỉ nhà","Kiểm tra quyền công bố và bảo vệ danh tính"],correct:2},
  {text:"Khi phát hiện trang web lừa đảo, nên?",options:["Báo cáo qua kênh phù hợp","Tự đăng nhập thử","Chia sẻ link để mọi người xem"],correct:0},
  {text:"Bạn bè muốn giữ bí mật việc bị đe dọa trên mạng, bạn nên?",options:["Phớt lờ","Tôn trọng và tìm người lớn tin cậy hỗ trợ","Phát tán câu chuyện"],correct:1},
  {text:"Một thông báo AI giả mạo lãnh đạo yêu cầu mật khẩu, nên?",options:["Làm theo","Hỏi trong nhóm công khai","Xác minh lại qua đầu mối chính thức"],correct:2}
];

function shuffled<T>(input:T[]):T[] {
  const out=input.slice();
  for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
  return out;
}

type Answer = { question: Question; choice: number | null; points: number };
const limit = 15000;

export function QuizPractice() {
  const [level, setLevel] = useState<"basic" | "advanced">("basic");
  const [timed, setTimed] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [remaining, setRemaining] = useState(limit);
  const [feedback, setFeedback] = useState(false);
  const deadline = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const bank = level === "basic" ? basic : advanced;
  const index = answers.length - (feedback ? 1 : 0);
  const current = questions[index];
  const missed = answers.filter(answer => answer.choice !== answer.question.correct);
  const score = answers.reduce((sum, answer) => sum + answer.points, 0);
  const total = questions.length;

  function begin(items: Question[], withTimer: boolean) {
    setTimed(withTimer);
    setQuestions(shuffled(items));
    setAnswers([]);
    setFeedback(false);
    setRemaining(limit);
    deadline.current = Date.now() + limit;
  }

  useEffect(() => {
    if (!total || feedback) return;
    heading.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [questions, index, feedback, total]);

  useEffect(() => {
    if (!timed || !current) return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, deadline.current - Date.now());
      setRemaining(left);
      if (left === 0) {
        deadline.current = Date.now() + limit;
        setAnswers(previous => previous.length === index
          ? [...previous, { question: current, choice: null, points: 0 }]
          : previous);
        setRemaining(limit);
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [current, index, timed]);

  function choose(option: number) {
    if (feedback) return;
    const left = deadline.current - Date.now();
    const choice = timed && left <= 0 ? null : option;
    const points = choice !== current.correct ? 0 : !timed ? 1 : left >= 10000 ? 3 : left >= 5000 ? 2 : 1;
    setAnswers(previous => previous.length === index
      ? [...previous, { question: current, choice, points }]
      : previous);
    if (timed) {
      deadline.current = Date.now() + limit;
      setRemaining(limit);
    } else {
      setFeedback(true);
    }
  }

  return (
    <section className="content-section">
      <h2>Luyện tập an toàn mạng</h2>
      <div className="demo-panel quiz-panel" ref={panel}>
        {!total ? <>
          <label className="field">Mức độ
            <select value={level} onChange={event => setLevel(event.target.value === "basic" ? "basic" : "advanced")}>
              <option value="basic">Cơ bản</option>
              <option value="advanced">Cấp cao</option>
            </select>
          </label>
          <label className="field">Cách chơi
            <select value={timed ? "timed" : "practice"} onChange={event => setTimed(event.target.value === "timed")}>
              <option value="timed">Thử thách 15 giây</option>
              <option value="practice">Luyện tập không giới hạn thời gian</option>
            </select>
          </label>
          <p>{bank.length} câu hỏi. {timed
            ? "Mỗi câu có 15 giây. Trả lời đúng trong 5 giây đầu được 3 điểm, trong 5 giây tiếp theo được 2 điểm, sau đó được 1 điểm."
            : "Bạn có thể đọc kỹ từng câu và xem đáp án ngay sau khi chọn."}</p>
          <button className="button button-blue" onClick={() => begin(bank, timed)}>Bắt đầu</button>
        </> : current ? <>
          <div className="meta-row">
            <span>Câu {index + 1}/{total}</span>
            {timed && <span role="timer">{Math.ceil(remaining / 1000)} giây</span>}
          </div>
          <div className="progress" aria-hidden="true">
            <span style={{ width: (timed ? remaining / limit : (index + 1) / total) * 100 + "%" }} />
          </div>
          <h3 className="quiz-question" tabIndex={-1} ref={heading}>{current.text}</h3>
          {current.options.map((option, i) => (
            <button className="quiz-answer" disabled={feedback} key={i}
              data-result={feedback ? i === current.correct ? "correct" : i === answers[index].choice ? "wrong" : undefined : undefined}
              onClick={() => choose(i)}>
              {String.fromCharCode(65 + i)}. {option}
            </button>
          ))}
          {feedback ? <>
            <p role="status">{answers[index].choice === current.correct
              ? "Chính xác!"
              : "Chưa đúng. Đáp án đúng là " + current.options[current.correct] + "."}</p>
            <button className="button button-blue" autoFocus onClick={() => setFeedback(false)}>
              {index + 1 === total ? "Xem kết quả" : "Câu tiếp theo"}
            </button>
          </> : timed && <p>{score}/{total * 3} điểm</p>}
        </> : <>
          <h3 className="quiz-question" tabIndex={-1} ref={heading}>Bạn trả lời đúng {total - missed.length}/{total} câu</h3>
          {timed && <p className="quiz-leaderboard-score">{score}/{total * 3} điểm</p>}
          {missed.length > 0 && <details className="quiz-review">
            <summary>Xem lại {missed.length} câu sai hoặc hết giờ</summary>
            <ol>{missed.map(({ question, choice }) => (
              <li key={question.text}>
                <strong>{question.text}</strong>
                <p>{choice === null ? "Hết giờ" : "Bạn chọn “" + question.options[choice] + "”"}</p>
                <p>Đáp án đúng <strong>{question.options[question.correct]}</strong></p>
              </li>
            ))}</ol>
          </details>}
          <div className="button-row">
            {missed.length > 0 && <button className="button button-blue"
              onClick={() => begin(missed.map(answer => answer.question), false)}>
              Ôn {missed.length} câu không tính giờ
            </button>}
            <button className="button button-outline" onClick={() => begin(bank, timed)}>Chơi lại {bank.length} câu</button>
            <button className="button button-outline" onClick={() => { setQuestions([]); setAnswers([]); }}>Đổi cách chơi</button>
          </div>
        </>}
      </div>
      <p>Điểm chỉ hiển thị trên thiết bị của bạn.</p>
    </section>
  );
}
