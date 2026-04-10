console.log("Quartz WebSocket-SERVER © 2020 FUGAMARU");

var socketio = require("socket.io");
var express = require("express");
console.log("[Quartz]ライブラリをロードしました");
var app = express();
	app.use(express.static(__dirname));
	app.use(express.static(__dirname + '/Web'));

var port = 8080;
var server = app.listen(port);
var io = socketio.listen(server);

console.log("[Quartz]" + port + "番ポートでWebSocketサーバーを起動しました");

console.log("[Quartz]ライブラリをロードしました");
console.log("--------------------WebSocket通信ログ--------------------");

io.on("connection", function(socket){
	socket.emit("welcome", "OK");

	socket.on("join", function(msg){
		io.emit("MC_join", {displayName : msg, SocketID : socket.id});
		console.log("[Quartz]接続 - " + msg + "(ID:" + socket.id + ")");
	});

	socket.on("play", function(msg){
		io.emit("play", msg);
		console.log("[Quartz]【MC】動画再生リクエスト一括送信 - " + msg);
	});

	socket.on("ytplay", function(msg){
		io.emit("ytplay", msg);
		console.log("[Quartz]【MC】YouTube再生リクエスト一括送信 - " + msg);
	});

	socket.on("pause", function(msg){
		io.emit("pause", msg);
		console.log("[Quartz]【MC】再生動画停止リクエスト一括送信 - " + msg);
	});

	socket.on("releasefs", function(msg){
		io.emit("releasefs", msg);
		console.log("[Quartz]【MC】FS解除リクエスト一括送信 - " + msg);
	});

	socket.on("startPlaying", function(msg){
		io.emit("startPlaying", msg);
		console.log("[Quartz]動画再生開始 - " + msg);
	});

	socket.on("yt-startPlaying", function(msg){
		io.emit("yt-startPlaying", msg);
		console.log("[Quartz]YouTube再生開始 - " + msg);
	});

	socket.on("yt-endedPlaying", function(msg){
		io.emit("yt-endedPlaying", msg);
		console.log("[Quartz]YouTube再生終了 - " + msg);
	});

	socket.on("pausePlaying", function(msg){
		io.emit("pausePlaying", msg);
		console.log("[Quartz]動画再生一時停止 - " + msg);
	});

	socket.on("endedPlaying", function(msg){
		io.emit("endedPlaying", msg);
		console.log("[Quartz]動画再生終了 - " + msg);
	});

	socket.on("yt-currentTime", function(msg){
		io.emit("yt-currentTime", {msg: msg, ID: socket.id});
	});

	socket.on("disconnect", function(){
		io.emit("disconnected", socket.id);
		console.log("[Quartz]切断 - ID:" + socket.id);
	});
});
