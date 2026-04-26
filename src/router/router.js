import VueRouter from 'vue-router'
//引入组件
import Index from '../pages'
import Home from '../pages/home/home'
import Login from '../pages/login/login'
import Register from '../pages/register/register'
import Center from '../pages/center/center'
import Storeup from '../pages/storeup/list'
import payList from '../pages/pay'

import shengchanshangList from '../pages/shengchanshang/list'
import shengchanshangDetail from '../pages/shengchanshang/detail'
import shengchanshangAdd from '../pages/shengchanshang/add'
import jingxiaoshangList from '../pages/jingxiaoshang/list'
import jingxiaoshangDetail from '../pages/jingxiaoshang/detail'
import jingxiaoshangAdd from '../pages/jingxiaoshang/add'
import shebeifenleiList from '../pages/shebeifenlei/list'
import shebeifenleiDetail from '../pages/shebeifenlei/detail'
import shebeifenleiAdd from '../pages/shebeifenlei/add'
import shebeixinxiList from '../pages/shebeixinxi/list'
import shebeixinxiDetail from '../pages/shebeixinxi/detail'
import shebeixinxiAdd from '../pages/shebeixinxi/add'
import shebeisuyuanList from '../pages/shebeisuyuan/list'
import shebeisuyuanDetail from '../pages/shebeisuyuan/detail'
import shebeisuyuanAdd from '../pages/shebeisuyuan/add'
import jinhuoxinxiList from '../pages/jinhuoxinxi/list'
import jinhuoxinxiDetail from '../pages/jinhuoxinxi/detail'
import jinhuoxinxiAdd from '../pages/jinhuoxinxi/add'
import xiaoshoujiluList from '../pages/xiaoshoujilu/list'
import xiaoshoujiluDetail from '../pages/xiaoshoujilu/detail'
import xiaoshoujiluAdd from '../pages/xiaoshoujilu/add'
import tuihuojiluList from '../pages/tuihuojilu/list'
import tuihuojiluDetail from '../pages/tuihuojilu/detail'
import tuihuojiluAdd from '../pages/tuihuojilu/add'
import huanhuojiluList from '../pages/huanhuojilu/list'
import huanhuojiluDetail from '../pages/huanhuojilu/detail'
import huanhuojiluAdd from '../pages/huanhuojilu/add'
import zixunxinxiList from '../pages/zixunxinxi/list'
import zixunxinxiDetail from '../pages/zixunxinxi/detail'
import zixunxinxiAdd from '../pages/zixunxinxi/add'
import News from '../pages/news/news-list'
import NewsDetail from '../pages/news/news-detail'
import chatmessageList from '../pages/chatmessage/list'
import chatmessageDetail from '../pages/chatmessage/detail'
import chatmessageAdd from '../pages/chatmessage/add'
import friendList from '../pages/friend/list'
import friendDetail from '../pages/friend/detail'
import friendAdd from '../pages/friend/add'
import discussshebeixinxiList from '../pages/discussshebeixinxi/list'
import discussshebeixinxiDetail from '../pages/discussshebeixinxi/detail'
import discussshebeixinxiAdd from '../pages/discussshebeixinxi/add'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}

//配置路由
export default new VueRouter({
	routes:[
		{
      path: '/',
      redirect: '/index/home'
    },
		{
			path: '/index',
			component: Index,
			children:[
				{
					path: 'home',
					component: Home
				},
				{
					path: 'center',
					component: Center,
				},
				{
					path: 'pay',
					component: payList,
				},
				{
					path: 'storeup',
					component: Storeup
				},
				{
					path: 'shengchanshang',
					component: shengchanshangList
				},
				{
					path: 'shengchanshangDetail',
					component: shengchanshangDetail
				},
				{
					path: 'shengchanshangAdd',
					component: shengchanshangAdd
				},
				{
					path: 'jingxiaoshang',
					component: jingxiaoshangList
				},
				{
					path: 'jingxiaoshangDetail',
					component: jingxiaoshangDetail
				},
				{
					path: 'jingxiaoshangAdd',
					component: jingxiaoshangAdd
				},
				{
					path: 'shebeifenlei',
					component: shebeifenleiList
				},
				{
					path: 'shebeifenleiDetail',
					component: shebeifenleiDetail
				},
				{
					path: 'shebeifenleiAdd',
					component: shebeifenleiAdd
				},
				{
					path: 'shebeixinxi',
					component: shebeixinxiList
				},
				{
					path: 'shebeixinxiDetail',
					component: shebeixinxiDetail
				},
				{
					path: 'shebeixinxiAdd',
					component: shebeixinxiAdd
				},
				{
					path: 'shebeisuyuan',
					component: shebeisuyuanList
				},
				{
					path: 'shebeisuyuanDetail',
					component: shebeisuyuanDetail
				},
				{
					path: 'shebeisuyuanAdd',
					component: shebeisuyuanAdd
				},
				{
					path: 'jinhuoxinxi',
					component: jinhuoxinxiList
				},
				{
					path: 'jinhuoxinxiDetail',
					component: jinhuoxinxiDetail
				},
				{
					path: 'jinhuoxinxiAdd',
					component: jinhuoxinxiAdd
				},
				{
					path: 'xiaoshoujilu',
					component: xiaoshoujiluList
				},
				{
					path: 'xiaoshoujiluDetail',
					component: xiaoshoujiluDetail
				},
				{
					path: 'xiaoshoujiluAdd',
					component: xiaoshoujiluAdd
				},
				{
					path: 'tuihuojilu',
					component: tuihuojiluList
				},
				{
					path: 'tuihuojiluDetail',
					component: tuihuojiluDetail
				},
				{
					path: 'tuihuojiluAdd',
					component: tuihuojiluAdd
				},
				{
					path: 'huanhuojilu',
					component: huanhuojiluList
				},
				{
					path: 'huanhuojiluDetail',
					component: huanhuojiluDetail
				},
				{
					path: 'huanhuojiluAdd',
					component: huanhuojiluAdd
				},
				{
					path: 'zixunxinxi',
					component: zixunxinxiList
				},
				{
					path: 'zixunxinxiDetail',
					component: zixunxinxiDetail
				},
				{
					path: 'zixunxinxiAdd',
					component: zixunxinxiAdd
				},
				{
					path: 'news',
					component: News
				},
				{
					path: 'newsDetail',
					component: NewsDetail
				},
				{
					path: 'chatmessage',
					component: chatmessageList
				},
				{
					path: 'chatmessageDetail',
					component: chatmessageDetail
				},
				{
					path: 'chatmessageAdd',
					component: chatmessageAdd
				},
				{
					path: 'friend',
					component: friendList
				},
				{
					path: 'friendDetail',
					component: friendDetail
				},
				{
					path: 'friendAdd',
					component: friendAdd
				},
				{
					path: 'discussshebeixinxi',
					component: discussshebeixinxiList
				},
				{
					path: 'discussshebeixinxiDetail',
					component: discussshebeixinxiDetail
				},
				{
					path: 'discussshebeixinxiAdd',
					component: discussshebeixinxiAdd
				},
			]
		},
		{
			path: '/login',
			component: Login
		},
		{
			path: '/register',
			component: Register
		},
	]
})
