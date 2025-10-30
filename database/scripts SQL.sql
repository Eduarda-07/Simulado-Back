create database db_livro;
use db_livro;

create table tbl_livro(
	id int auto_increment primary key,
    titulo varchar(100) not null,
    data_publicacao date not null, 
    quantidade int not null,
    isbn varchar(45) not null,
    status boolean not null
);

create table tbl_usuario(
	id int auto_increment primary key,
    login varchar(45) not null,
    senha varchar(45) not null
);

create table tbl_tipo_movimentacao(
	id int auto_increment primary key,
    tipo varchar(45) not null
);

create table tbl_movimentacao(
	id int auto_increment primary key,
    id_movimentacao int not null,
    id_usuario int not null,
    quantidade int not null,
    data_movimentacao date not null, 
    id_livro int not null,
    
    constraint fk_tipo_movimentacao foreign key(id_movimentacao) references tbl_tipo_movimentacao(id),
    constraint fk_usuario_movimentacao foreign key(id_usuario) references tbl_usuario(id),
    constraint fk_livro_movimentacao foreign key(id_livro) references tbl_livro(id)
);
