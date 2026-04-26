






































<template>
	<div class="add-update-preview">
		<el-form
			class="add-update-form"
			ref="ruleForm"
			:model="ruleForm"
			:rules="rules"
			label-width="200px"
			>
			<el-form-item class="add-item" label="退货编号" prop="xiaoshoubianhao">
				<el-input v-model="ruleForm.xiaoshoubianhao" 
					placeholder="退货编号" clearable :readonly="ro.xiaoshoubianhao"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="进货编号" prop="jinhuobianhao">
				<el-input v-model="ruleForm.jinhuobianhao" 
					placeholder="进货编号" clearable :readonly="ro.jinhuobianhao"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="设备名称" prop="shebeimingcheng">
				<el-input v-model="ruleForm.shebeimingcheng" 
					placeholder="设备名称" clearable :readonly="ro.shebeimingcheng"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="设备图片" v-if="type!='cross' || (type=='cross' && !ro.shebeitupian)" prop="shebeitupian">
				<file-upload
					tip="点击上传设备图片"
					action="file/upload"
					:limit="3"
					:multiple="true"
					:disabled="ro.shebeitupian"
					:fileUrls="ruleForm.shebeitupian?ruleForm.shebeitupian:''"
					@change="shebeitupianUploadChange"
					></file-upload>
			</el-form-item>
			<el-form-item class="add-item" v-else label="设备图片" prop="shebeitupian">
				<img v-if="ruleForm.shebeitupian.substring(0,4)=='http'" class="upload-img" v-bind:key="index" :src="ruleForm.shebeitupian.split(',')[0]">
				<img v-else class="upload-img" v-bind:key="index" v-for="(item,index) in ruleForm.shebeitupian.split(',')" :src="baseUrl+item">
			</el-form-item>
			<el-form-item class="add-item"  label="设备分类" prop="shebeifenlei">
				<el-select v-model="ruleForm.shebeifenlei" placeholder="请选择设备分类" :disabled="ro.shebeifenlei"  filterable>
					<el-option
						v-for="(item,index) in shebeifenleiOptions"
						:key="index"
						:label="item"
						:value="item">
					</el-option>
				</el-select>
			</el-form-item>
			<el-form-item class="add-item" label="设备型号" prop="shebeixinghao">
				<el-input v-model="ruleForm.shebeixinghao" 
					placeholder="设备型号" clearable :readonly="ro.shebeixinghao"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="生产批次" prop="shengchanpici">
				<el-input v-model="ruleForm.shengchanpici" 
					placeholder="生产批次" clearable :readonly="ro.shengchanpici"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="生产商账号" prop="shengchanshangzhanghao">
				<el-input v-model="ruleForm.shengchanshangzhanghao" 
					placeholder="生产商账号" clearable :readonly="ro.shengchanshangzhanghao"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="生产商名称" prop="shengchanshangmingcheng">
				<el-input v-model="ruleForm.shengchanshangmingcheng" 
					placeholder="生产商名称" clearable :readonly="ro.shengchanshangmingcheng"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="退货数量" prop="kucun">
				<el-input v-model.number="ruleForm.kucun" 
					placeholder="退货数量" clearable :readonly="ro.kucun"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="价格" prop="jiage">
				<el-input-number v-model="ruleForm.jiage" placeholder="价格" :disabled="ro.jiage"></el-input-number>
			</el-form-item>
			<el-form-item class="add-item" label="合计价格" prop="hejijiage">
				<el-input v-model="hejijiage" placeholder="合计价格" disabled></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="销售时间" prop="xiaoshoushijian">
				<el-input v-model="ruleForm.xiaoshoushijian" 
					placeholder="销售时间" clearable :readonly="ro.xiaoshoushijian"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="购买用户" prop="goumaiyonghu">
				<el-input v-model="ruleForm.goumaiyonghu" 
					placeholder="购买用户" clearable :readonly="ro.goumaiyonghu"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="用户电话" prop="yonghudianhua">
				<el-input v-model="ruleForm.yonghudianhua" 
					placeholder="用户电话" clearable :readonly="ro.yonghudianhua"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="门店账号" prop="mendianzhanghao">
				<el-input v-model="ruleForm.mendianzhanghao" 
					placeholder="门店账号" clearable :readonly="ro.mendianzhanghao"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="门店名称" prop="mendianmingcheng">
				<el-input v-model="ruleForm.mendianmingcheng" 
					placeholder="门店名称" clearable :readonly="ro.mendianmingcheng"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="退货时间" prop="tuihuoshijian">
				<el-date-picker
					:disabled="ro.tuihuoshijian"
					value-format="yyyy-MM-dd HH:mm:ss"
					v-model="ruleForm.tuihuoshijian" 
					type="datetime"
					placeholder="退货时间">
				</el-date-picker>
			</el-form-item>
			<el-form-item class="add-item" label="退货说明" prop="tuihuoshuoming">
				<el-input
					type="textarea"
					:rows="8"
					:disabled="ro.tuihuoshuoming"
					placeholder="退货说明"
					v-model="ruleForm.tuihuoshuoming">
					</el-input>
			</el-form-item>

			<el-form-item class="add-btn-item">
				<el-button class="submitBtn"  type="primary" @click="onSubmit(null)">
					<span class="icon iconfont icon-xiugai13"></span>
					<span class="text">提交信息</span>
				</el-button>
				<el-button class="closeBtn" @click="back()">
					<span class="icon iconfont icon-shanchu7"></span>
					<span class="text">取消</span>
				</el-button>
			</el-form-item>
		</el-form>
	</div>
</template>

<script>
	export default {
		data() {
			return {
				id: '',
				baseUrl: '',
				ro:{
					xiaoshoubianhao : false,
					jinhuobianhao : false,
					shebeimingcheng : false,
					shebeitupian : false,
					shebeifenlei : false,
					shebeixinghao : false,
					shengchanpici : false,
					shengchanshangzhanghao : false,
					shengchanshangmingcheng : false,
					kucun : false,
					jiage : false,
					hejijiage : false,
					xiaoshoushijian : false,
					goumaiyonghu : false,
					yonghudianhua : false,
					mendianzhanghao : false,
					mendianmingcheng : false,
					tuihuoshijian : false,
					tuihuoshuoming : false,
				},
				type: '',
				userTableName: localStorage.getItem('UserTableName'),
				ruleForm: {
					xiaoshoubianhao: '',
					jinhuobianhao: '',
					shebeimingcheng: '',
					shebeitupian: '',
					shebeifenlei: '',
					shebeixinghao: '',
					shengchanpici: '',
					shengchanshangzhanghao: '',
					shengchanshangmingcheng: '',
					kucun: '',
					jiage: '',
					hejijiage: '',
					xiaoshoushijian: '',
					goumaiyonghu: '',
					yonghudianhua: '',
					mendianzhanghao: '',
					mendianmingcheng: '',
					tuihuoshijian: '',
					tuihuoshuoming: '',
				},
				shebeifenleiOptions: [],

				rules: {
					xiaoshoubianhao: [
					],
					jinhuobianhao: [
					],
					shebeimingcheng: [
						{ required: true, message: '设备名称不能为空', trigger: 'blur' },
					],
					shebeitupian: [
					],
					shebeifenlei: [
					],
					shebeixinghao: [
						{ required: true, message: '设备型号不能为空', trigger: 'blur' },
					],
					shengchanpici: [
					],
					shengchanshangzhanghao: [
					],
					shengchanshangmingcheng: [
					],
					kucun: [
						{ required: true, message: '退货数量不能为空', trigger: 'blur' },
						{ validator: this.$validate.isIntNumer, trigger: 'blur' },
						{ validator: (rule, val, cb) => 
							val >= 1 ? cb() : cb('范围需大于等于1')
						},
					],
					jiage: [
						{ required: true, message: '价格不能为空', trigger: 'blur' },
						{ validator: this.$validate.isNumber, trigger: 'blur' },
					],
					hejijiage: [
						{ validator: this.$validate.isNumber, trigger: 'blur' },
					],
					xiaoshoushijian: [
					],
					goumaiyonghu: [
						{ required: true, message: '购买用户不能为空', trigger: 'blur' },
					],
					yonghudianhua: [
						{ required: true, message: '用户电话不能为空', trigger: 'blur' },
						{ validator: this.$validate.isMobile, trigger: 'blur' },
					],
					mendianzhanghao: [
					],
					mendianmingcheng: [
					],
					tuihuoshijian: [
					],
					tuihuoshuoming: [
						{ required: true, message: '退货说明不能为空', trigger: 'blur' },
					],
				},
				centerType: false,
			};
		},
		computed: {
			sessionForm() {
				return JSON.parse(localStorage.getItem('sessionForm'))
			},
			hejijiage : {
				get: function () {
					let c = this.ruleForm
					let a = c.kucun*c.jiage
					this.ruleForm.hejijiage = a?Number(Number(a).toFixed(2)):0
					return a?Number(Number(a).toFixed(2)):0
				}
				
			},



		},
		components: {
		},
		created() {
			if(this.$route.query.centerType){
				this.centerType = true
			}
			//this.bg();
			let type = this.$route.query.type ? this.$route.query.type : '';
			this.init(type);
			this.baseUrl = this.$config.baseUrl;
			this.ruleForm.tuihuoshijian = this.getCurDateTime()
		},
		methods: {
			getMakeZero(s) {
				return s < 10 ? '0' + s : s;
			},
			// 下载
			download(file ){
				window.open(`${file}`)
			},
			// 初始化
			init(type) {
				this.type = type;
				if(type=='cross'){
					var obj = JSON.parse(localStorage.getItem('crossObj'));
					for (var o in obj){
						if(o=='xiaoshoubianhao'){
							this.ruleForm.xiaoshoubianhao = obj[o];
							this.ro.xiaoshoubianhao = true;
							continue;
						}
						if(o=='jinhuobianhao'){
							this.ruleForm.jinhuobianhao = obj[o];
							this.ro.jinhuobianhao = true;
							continue;
						}
						if(o=='shebeimingcheng'){
							this.ruleForm.shebeimingcheng = obj[o];
							this.ro.shebeimingcheng = true;
							continue;
						}
						if(o=='shebeitupian'){
							this.ruleForm.shebeitupian = obj[o]?obj[o].split(",")[0]:'';
							this.ro.shebeitupian = true;
							continue;
						}
						if(o=='shebeifenlei'){
							this.ruleForm.shebeifenlei = obj[o];
							this.ro.shebeifenlei = true;
							continue;
						}
						if(o=='shebeixinghao'){
							this.ruleForm.shebeixinghao = obj[o];
							this.ro.shebeixinghao = true;
							continue;
						}
						if(o=='shengchanpici'){
							this.ruleForm.shengchanpici = obj[o];
							this.ro.shengchanpici = true;
							continue;
						}
						if(o=='shengchanshangzhanghao'){
							this.ruleForm.shengchanshangzhanghao = obj[o];
							this.ro.shengchanshangzhanghao = true;
							continue;
						}
						if(o=='shengchanshangmingcheng'){
							this.ruleForm.shengchanshangmingcheng = obj[o];
							this.ro.shengchanshangmingcheng = true;
							continue;
						}
						if(o=='kucun'){
							this.ruleForm.kucun = obj[o];
							this.ro.kucun = true;
							continue;
						}
						if(o=='jiage'){
							this.ruleForm.jiage = obj[o];
							this.ro.jiage = true;
							continue;
						}
						if(o=='hejijiage'){
							this.ruleForm.hejijiage = obj[o];
							this.ro.hejijiage = true;
							continue;
						}
						if(o=='xiaoshoushijian'){
							this.ruleForm.xiaoshoushijian = obj[o];
							this.ro.xiaoshoushijian = true;
							continue;
						}
						if(o=='goumaiyonghu'){
							this.ruleForm.goumaiyonghu = obj[o];
							this.ro.goumaiyonghu = true;
							continue;
						}
						if(o=='yonghudianhua'){
							this.ruleForm.yonghudianhua = obj[o];
							this.ro.yonghudianhua = true;
							continue;
						}
						if(o=='mendianzhanghao'){
							this.ruleForm.mendianzhanghao = obj[o];
							this.ro.mendianzhanghao = true;
							continue;
						}
						if(o=='mendianmingcheng'){
							this.ruleForm.mendianmingcheng = obj[o];
							this.ro.mendianmingcheng = true;
							continue;
						}
						if(o=='tuihuoshijian'){
							this.ruleForm.tuihuoshijian = obj[o];
							this.ro.tuihuoshijian = true;
							continue;
						}
						if(o=='tuihuoshuoming'){
							this.ruleForm.tuihuoshuoming = obj[o];
							this.ro.tuihuoshuoming = true;
							continue;
						}
					}
					this.ruleForm.kucun = 0
					this.ro.kucun = false
					this.ruleForm.hejijiage = 0
					this.ro.hejijiage = false
				}else if(type=='edit'){
					this.info()
				}
				// 获取用户信息
				this.$http.get(this.userTableName + '/session', {emulateJSON: true}).then(res => {
					if (res.data.code == 0) {
						var json = res.data.data;
						this.ro.xiaoshoushijian = true;
						this.ro.goumaiyonghu = true;
						if((json.mendianzhanghao!=''&&json.mendianzhanghao) || json.mendianzhanghao==0){
							this.ruleForm.mendianzhanghao = json.mendianzhanghao;
							this.ro.mendianzhanghao = true;
						}
						if((json.mendianmingcheng!=''&&json.mendianmingcheng) || json.mendianmingcheng==0){
							this.ruleForm.mendianmingcheng = json.mendianmingcheng;
							this.ro.mendianmingcheng = true;
						}
						this.ro.mendianmingcheng = true;
						this.ro.tuihuoshijian = true;
					}
				});
				this.$http.get('option/shebeifenlei/shebeifenlei', {}).then(res => {
					if (res.data.code == 0) {
						this.shebeifenleiOptions = res.data.data;
					}
				});

				if (localStorage.getItem('raffleType') && localStorage.getItem('raffleType') != null) {
					localStorage.removeItem('raffleType')
					setTimeout(() => {
						this.onSubmit(null)
					}, 300)
				}
			},

			// 多级联动参数
			// 多级联动参数
			async info() {
				await this.$http.get(`tuihuojilu/detail/${this.$route.query.id}`, {emulateJSON: true}).then(res => {
					if (res.data.code == 0) {
						this.ruleForm = res.data.data;
					}
				});
			},
			// 提交
			async onSubmit(subMitType=null) {
				await this.$refs["ruleForm"].validate(async valid => {
					if(valid) {
						if(this.ruleForm.hejijiage==0){
							this.$message.error('合计价格不能为空')
							return false
						}
						if(!this.ruleForm.kucun&&this.ruleForm.kucun!=0){
							this.$message.error("退货数量不能为空");
							return
						}
						var obj = JSON.parse(localStorage.getItem('crossObj'));
						if(obj.kucun<this.ruleForm.kucun){
							this.$message.error("退货数量不足");
							return
						}
						if(!this.ruleForm.hejijiage&&this.ruleForm.hejijiage!=0){
							this.$message.error("合计价格不能为空");
							return
						}
						var obj = JSON.parse(localStorage.getItem('crossObj'));
						if(obj.hejijiage<this.ruleForm.hejijiage){
							this.$message.error("合计价格不足");
							return
						}
						if(!this.ruleForm.id) {
							delete this.ruleForm.userid
						}
						if(this.type=='cross'){
							var statusColumnName = localStorage.getItem('statusColumnName');
							var statusColumnValue = localStorage.getItem('statusColumnValue');
							if(statusColumnName && statusColumnName!='') {
								var obj = JSON.parse(localStorage.getItem('crossObj'));
								if(!statusColumnName.startsWith("[")) {
									for (var o in obj){
										if(o==statusColumnName){
											obj[o] = statusColumnValue;
										}
									}
									var table = localStorage.getItem('crossTable');
									await this.$http.post(table+'/update', obj).then(res => {});
								}
							}
							// 跨表计算
							var obj = JSON.parse(localStorage.getItem('crossObj'));
							var table = localStorage.getItem('crossTable');
						}

						let changeType = true
						let errMsg = ''
						let hasBackType = false
						await this.$http.post(`tuihuojilu/${this.ruleForm.id?'update':this.centerType?'save':'add'}`, this.ruleForm).then(async res => {
							if (res.data.code == 0) {
								await this.$message({
									message: '操作成功',
									type: 'success',
									duration: 1500,
									onClose: () => {
										this.$router.go(-1);
										
									}
								});
							} else {
								this.$message({
									message: res.data.msg,
									type: 'error',
									duration: 1500
								});
							}
						});
					}
				});
			},
			// 获取uuid
			getUUID () {
				return new Date().getTime();
			},
			// 返回
			back() {
				this.$router.go(-1);
			},
			shebeitupianUploadChange(fileUrls) {
				this.ruleForm.shebeitupian = fileUrls.replace(new RegExp(this.$config.baseUrl,"g"),"");
			},
		}
	};
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	.add-update-preview {
		padding: 20px 10% 40px;
		margin: 10px auto;
		background: none;
		width: 100%;
		position: relative;
		.add-update-form {
			border: 0px solid #eee;
			border-radius: 10px;
			padding: 40px 20% 20px 10%;
			background: none;
			width: 100%;
			position: relative;
			.add-item.el-form-item {
				border: 1px solid #707070;
				padding: 0;
				margin: 0 0 24px;
				background: none;
				/deep/ .el-form-item__label {
					padding: 0 0px 0 10px;
					color: #333;
					white-space: nowrap;
					font-weight: 500;
					width: 200px;
					font-size: 16px;
					line-height: 40px;
					text-align: left;
				}
				/deep/ .el-form-item__content {
					margin-left: 200px;
				}
				.el-input {
					width: 100%;
				}
				.el-input /deep/ .el-input__inner {
					border: 0px solid #eee;
					border-radius: 0px;
					padding: 0 12px;
					box-shadow: none;
					outline: none;
					color: #666;
					background: none;
					width: 100%;
					font-size: 16px;
					height: 40px;
				}
				.el-input /deep/ .el-input__inner[readonly="readonly"] {
					border: 0;
					cursor: not-allowed;
					border-radius: 4px;
					padding: 0 12px;
					box-shadow: none;
					outline: none;
					color: #999;
					background: none;
					width: 100%;
					font-size: 16px;
					height: 40px;
				}
				.el-input-number /deep/ .el-input__inner {
					text-align: left;
					border: 0px solid #eee;
					border-radius: 0px;
					padding: 0 12px;
					box-shadow: none;
					outline: none;
					color: #666;
					background: none;
					width: 100%;
					font-size: 16px;
					height: 40px;
				}
				.el-input-number /deep/ .is-disabled .el-input__inner {
					text-align: left;
					border: 0;
					cursor: not-allowed;
					border-radius: 4px;
					padding: 0 12px;
					box-shadow: none;
					outline: none;
					color: #999;
					background: none;
					width: 100%;
					font-size: 16px;
					height: 40px;
				}
				.el-input-number /deep/ .el-input-number__decrease {
					display: none;
				}
				.el-input-number /deep/ .el-input-number__increase {
					display: none;
				}
				.el-select {
					width: 100%;
				}
				.el-select /deep/ .el-input__inner {
					border: 0px solid #eee;
					border-radius: 0px;
					padding: 0 10px;
					box-shadow: none;
					outline: none;
					color: rgba(64, 158, 255, 1);
					background: none;
					width: 100%;
					font-size: 14px;
					height: 40px;
				}
				.el-select /deep/ .is-disabled .el-input__inner {
					border: 0;
					cursor: not-allowed;
					border-radius: 4px;
					padding: 0 10px;
					box-shadow: none;
					outline: none;
					color: #999;
					background: none;
					width: 100%;
					font-size: 14px;
					height: 40px;
				}
				.el-date-editor {
					width: 100%;
				}
				.el-date-editor /deep/ .el-input__inner {
					border: 0px solid #eee;
					border-radius: 0px;
					padding: 0 10px 0 30px;
					box-shadow: none;
					outline: none;
					color: #666;
					background: none;
					width: 100%;
					font-size: 16px;
					height: 40px;
				}
				.el-date-editor /deep/ .el-input__inner[readonly="readonly"] {
					border: 0;
					cursor: not-allowed;
					border-radius: 4px;
					padding: 0 10px 0 30px;
					box-shadow: none;
					outline: none;
					color: #999;
					background: none;
					width: 100%;
					font-size: 16px;
					height: 40px;
				}
				/deep/ .el-upload--picture-card {
					background: transparent;
					border: 0;
					border-radius: 0;
					width: auto;
					height: auto;
					line-height: initial;
					vertical-align: middle;
				}
				/deep/ .upload .upload-img {
					border: 1px solid #eee;
					cursor: pointer;
					border-radius: 0px;
					color: #999;
					width: 80px;
					font-size: 26px;
					line-height: 80px;
					text-align: center;
					height: 80px;
				}
				/deep/ .el-upload-list .el-upload-list__item {
					border: 1px solid #eee;
					cursor: pointer;
					border-radius: 0px;
					color: #999;
					width: 80px;
					font-size: 26px;
					line-height: 80px;
					text-align: center;
					height: 80px;
					font-size: 14px;
					line-height: 1.8;
				}
				/deep/ .el-upload .el-icon-plus {
					border: 1px solid #eee;
					cursor: pointer;
					border-radius: 0px;
					color: #999;
					width: 80px;
					font-size: 26px;
					line-height: 80px;
					text-align: center;
					height: 80px;
				}
				/deep/ .el-upload__tip {
					color: #666;
					font-size: 16px;
				}
				.el-textarea /deep/ .el-textarea__inner {
					border: 0px solid #eee;
					border-radius: 0px;
					padding: 12px;
					box-shadow: none;
					outline: none;
					color: #666;
					background: none;
					width: 100%;
					font-size: 16px;
					height: auto;
				}
				.el-textarea /deep/ .el-textarea__inner[readonly="readonly"] {
					border: 0;
					cursor: not-allowed;
					border-radius: 4px;
					padding: 12px;
					box-shadow: none;
					outline: none;
					color: #999;
					background: none;
					width: 100%;
					font-size: 16px;
					height: auto;
				}
				/deep/ .el-input__inner::placeholder {
					color: #123;
					font-size: 16px;
				}
				/deep/ textarea::placeholder {
					color: #123;
					font-size: 16px;
				}
				.editor {
					background-color: none;
					border-radius: 0;
					padding: 0;
					box-shadow: none;
					margin: 0;
					width: 100%;
					border-color: #ccc;
					border-width: 0;
					border-style: solid;
					height: auto;
				}
				.editor /deep/.ql-toolbar {
					border: 0px solid #eee;
					background: none;
					border-width: 0px 0px 0;
				}
				.editor /deep/.ql-container {
					border: 0px solid #eee;
					background: none;
					min-height: 180px;
				}
				.editor /deep/.ql-container .ql-blank::before {
					color: #999;
					background: none;
				}
				.upload-img {
					object-fit: cover;
					width: 120px;
					height: 120px;
				}
				.viewBtn {
					border: 0;
					cursor: pointer;
					padding: 0 20px;
					margin: 10px;
					color: #fff;
					display: inline-block;
					font-size: 14px;
					line-height: 34px;
					border-radius: 4px;
					outline: none;
					background: #ABDE53;
					width: auto;
					height: 34px;
				}
				.viewBtn:hover {
					opacity: 0.7;
				}
				.unviewBtn {
					border: 0;
					cursor: pointer;
					padding: 0 20px;
					margin: 10px;
					color: #666;
					display: inline-block;
					font-size: 14px;
					line-height: 34px;
					border-radius: 4px;
					outline: none;
					background: #ABDE53;
					width: auto;
					height: 34px;
				}
				.unviewBtn:hover {
					opacity: 0.8;
				}
			}
			.add-btn-item {
				padding: 0;
				margin: 20px auto;
				width: 100%;
				text-align: center;
				.submitBtn {
					border: 0;
					cursor: pointer;
					border-radius: 20px;
					padding: 0 20px;
					margin: 0 20px 0 0;
					outline: none;
					background: #ABDE53;
					display: inline-block;
					width: auto;
					font-size: 14px;
					line-height: 40px;
					height: 40px;
					.icon {
						color: rgba(255, 255, 255, 1);
					}
					.text {
						color: rgba(255, 255, 255, 1);
						font-size: 16px;
					}
				}
				.submitBtn:hover {
					opacity: 0.7;
					.icon {
						color: #fff;
					}
					.text {
						color: #fff;
					}
				}
				.closeBtn {
					border: 0px solid #ff000020;
					cursor: pointer;
					padding: 0 15px 0 10px;
					margin: 0 20px 0 0;
					display: inline-block;
					font-size: 16px;
					line-height: 40px;
					border-radius: 20px;
					outline: none;
					background: #ABDE53;
					width: auto;
					min-width: 120px;
					height: 40px;
					.icon {
						color: #FFF;
						font-size: 18px;
					}
					.text {
						color: #FFF;
						font-size: 16px;
					}
				}
				.closeBtn:hover {
					opacity: 0.7;
					.icon {
					}
					.text {
					}
				}
			}
		}
	}
	.el-date-editor.el-input {
		width: auto;
	}
</style>
