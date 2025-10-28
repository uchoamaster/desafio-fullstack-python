from sqlalchemy import Column, Integer, String, Enum, DateTime, func
from .database import Base
import enum

class StatusEnum(str, enum.Enum):
    pendente = "pendente"
    concluida = "concluida"

class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    titulo = Column(String(200), nullable=False)
    descricao = Column(String(1000), nullable=True)
    status = Column(Enum(StatusEnum), nullable=False, default=StatusEnum.pendente)
    data_criacao = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
