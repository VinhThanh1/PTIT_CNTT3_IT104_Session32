import Couter from './pages/Couter'
import Student from './pages/Student'
import Profile from './pages/Profile'
import ListPost from './pages/ListPost'
import CounterEx03 from './pages/CounterEx03'
import RandomNumber from './pages/RandomNumber'
import ChangeState from './pages/ChangeState'
import ThemeLightDark from './pages/ThemeLightDark'
import Login from './pages/Login'
import Register from './pages/Register'

export default function App() {
  /*
    1. npm i react-redux redux
    2. Tạo các hàm reducer
    3. Tạo rootReducer
    4. Tạo kho dữ liệu: const store = createStore(rootReducer)
    5. Cung cấp cho toàn bộ ứng dụng dùng
      <Provider store={store}>
    ==========================================================
    6. Khi muốn lấy dữ liệu trong kho ứng dụng REDUX
    ==> dùng useSelector()
    7. Khi muốn cập nhật state mới thì phải truyền action lên để các hàm reducer xử lý
    const dispath = useDisPatch();
    dispatch(
      {
        type:"INCREASE"
      }
    )
      TRONG HÀM REDUCER PHẢI TÍNH TOÁN TRẢ VỀ STATE MỚI!
  */

  return (
    <div>
      <h1>REDUX</h1>
      <Couter></Couter>
      <hr />
      <Student></Student>
      <hr />
      <h2>Ex01</h2>
      <Profile></Profile>
      <hr />

      <h2>Ex02</h2>
      <ListPost></ListPost>
      <hr />

      <h2>Ex03</h2>
      <CounterEx03></CounterEx03>
      <hr />

      <h2>Ex04</h2>
      <RandomNumber></RandomNumber>
      <hr />

      <h2>Ex05</h2>
      <ChangeState></ChangeState>
      <hr />

      <h2>Ex06</h2>
      <ThemeLightDark></ThemeLightDark>
      <hr />

      <h2>Ex07, Ex08</h2>
      <Register></Register>
      <hr />
      <Login></Login>
      <hr />

    </div>
  )
}
